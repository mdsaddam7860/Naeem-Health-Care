# Naeem Health Care Diagnostic Centre website (Next.js)

```
npm install
npm run dev      # http://localhost:3000
npm run build    # static website in out/ - upload to any host
```

| To change | Edit |
|---|---|
| Phone numbers, addresses, email | `data/site.js` |
| Real photos | copy into `public/assets/`, then set the path in `data/site.js` |
| Colours and layout | `public/css/style.css` |
| Test prices | `npm run prices -- your-file.xlsx` (dry run), then add `--apply` |

Price = MRP + 15%. Special price = price - 20%. The rate list is for Naeem Health Care and Thyrocare only.
`--rollback` restores the previous price list. The price script needs Python with `openpyxl`.
