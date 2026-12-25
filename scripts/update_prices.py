#!/usr/bin/env python3
"""Rebuild data/rates.json from the Excel rate list. Needs: pip install openpyxl

  npm run prices -- RATES.xlsx              dry run, writes dry-run-diff.csv only
  npm run prices -- RATES.xlsx --apply      back up, then write
  npm run prices -- --rollback              restore the last backup

Price = MRP + 15%. Special price = that price - 20%. Whole rupees, halves up.
The "Your Rate" column is never read.
"""
import argparse, csv, json, pathlib, re, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA, BACKUP = ROOT / 'data' / 'rates.json', ROOT / 'data' / 'rates.json.bak'

CATEGORIES = {
    'fever': r'DENGUE|MALARIA|TYPHOID|TYPHI|WIDAL|FEVER|CHIKUNGUNYA|LEPTOSPIRA|SCRUB|INFLUENZA|\bFLU\b|H1N1',
    'diabetes': r'DIABET|GLUCOSE|HBA1C|HBA PROFILE|INSULIN|PEPTIDE|FRUCTOSAMINE',
    'thyroid': r'THYRO|TSH|\bT3\b|\bT4\b|FT3|FT4',
    'vitamins': r'VITAMIN|FOLATE|FOLIC|B12',
    'heart': r'LIPID|CARDIAC|HEART|CHOLESTEROL|TROPONIN|APOLIPO|HOMOCYSTEINE|TRIGLYCERIDE',
    'liver': r'LIVER|SGPT|SGOT|BILIRUBIN|HEPATITIS|FIBROSIS',
    'kidney': r'KIDNEY|KIDPRO|CREATININE|UREA|RENAL|URIC',
    'fullbody': r'FULL BODY|AAROGYAM|HEALTH ?CHECK|HEALTHY',
    'women': r'WOMEN|FEMALE|PCOD|PREGNAN|ANTENATAL|\bAMH\b|STREE|POSTPARTUM|MENOPAUSE|OVARIAN',
    'men': r'\bMENS?\b|\bMALE\b|PURUSH|PROSTATE|\bPSA\b|TESTOSTERONE|SEMEN',
    'allergy': r'ALLERG',
}

def clean(value):
    return ' '.join(str(value if value is not None else '').split())

def read_excel(path):
    import openpyxl
    rows, problems = [], []
    for sheet in openpyxl.load_workbook(path, data_only=True):
        title = sheet.title.strip()
        head = [clean(c) for c in next(sheet.iter_rows(max_row=1, values_only=True))]
        columns = [head.index(h) for h in ('Serial No', 'Test Code', 'Test Name', 'MRP')]
        for row in sheet.iter_rows(min_row=2, values_only=True):
            serial, code, name, mrp = (row[c] for c in columns)
            if not any((code, name, mrp)):
                continue
            code, name = clean(code), clean(name)
            try:
                x = round(float(mrp))
            except (TypeError, ValueError):
                x = 0
            if not code or x <= 0:
                problems.append(f'{title} serial {serial}: missing code or missing/zero MRP')
                continue
            rows.append({
                'code': code, 'sheet': title, 'name': name, 'mrp': x,
                'price': (x * 115 + 50) // 100,
                'special': (x * 92 + 50) // 100,
                'cats': [k for k, rx in CATEGORIES.items() if re.search(rx, name.upper())],
            })
    return rows, problems

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('excel', nargs='?')
    ap.add_argument('--apply', action='store_true')
    ap.add_argument('--rollback', action='store_true')
    a = ap.parse_args()
    if a.rollback:
        shutil.copy(BACKUP, DATA)
        return print('Restored', DATA)
    if not a.excel:
        ap.error('give the Excel file')
    rows, problems = read_excel(a.excel)
    old = json.loads(DATA.read_text(encoding='utf-8')) if DATA.exists() else []
    before = {(r['code'], r['sheet']): r for r in old}
    with open(ROOT / 'dry-run-diff.csv', 'w', newline='', encoding='utf-8-sig') as f:
        w = csv.writer(f)
        w.writerow(['Test Code', 'Sheet', 'Test Name', 'MRP', 'Old Price', 'Old Special Price', 'New Price', 'New Special Price'])
        for r in rows:
            o = before.pop((r['code'], r['sheet']), {})
            w.writerow([r['code'], r['sheet'], r['name'], r['mrp'], o.get('price', ''), o.get('special', ''), r['price'], r['special']])
    print(len(rows), 'rows read;', len(before), 'website items no longer in Excel;', len(problems), 'problems')
    for p in problems:
        print(' ', p)
    if not a.apply:
        return print('Dry run only. See dry-run-diff.csv.')
    if problems:
        sys.exit('Not applied: fix the problems first.')
    if DATA.exists():
        shutil.copy(DATA, BACKUP)
    DATA.write_text(json.dumps(rows, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print('Applied', len(rows), 'items.')

if __name__ == '__main__':
    main()
