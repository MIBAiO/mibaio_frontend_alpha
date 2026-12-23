# MIBAiO website maintenance

## Production and access

- Public address [www.mibaio.in](https://www.mibaio.in/)
- AWS Amplify Hosting app `d20md6ff0o9je0` in Mumbai (`ap-south-1`), branch `production`. The [Amplify preview host](https://production.d20md6ff0o9je0.amplifyapp.com/) serves the same branch.
- Hiox manages the domain registration and current DNS. Keep an export of the DNS zone and preserve the Zoho mail, verification, MQTT, and ACM certificate-validation records when editing website records.
- Search Console uses the `https://www.mibaio.in/` URL-prefix property. Keep the existing Domain property or older URL-prefix property for historical reporting.

## Change and publish

1. Make a short-lived Git branch and open a PR against `main`. Review the source changes and the GitHub Actions build and browser test results.
2. Build the chosen commit with Node.js 24. Leave `VITE_API_BASE_URL` unset for the public site. Run `npm ci`, `npm run build`, and `npm test`.
3. Package the production output. In PowerShell, use `tar.exe -a -cf mibaio-launch-new.zip -C dist .`. Check that index.html, sitemap.xml, robots.txt, llms.txt, assets/, and _pages/ are at the archive root.
4. In the existing Amplify app, choose **Deploy updates** for production and upload the new ZIP. If routing rules changed, update **Hosting → Rewrites and redirects** using the matching [JSON file](amplify-rewrites.json). Test routing changes on a separate deployment before applying them to production.
5. Record the commit SHA or tag, deployment ID, date, and ZIP filename together. Keep the last verified ZIP and its matching routing rules outside Git.

### Verify production

- Open the homepage, test the room controls, and refresh each product URL directly on a phone. Check the brochure, email, and WhatsApp links.
- Verify that the homepage, all three product pages, robots.txt, sitemap.xml, llms.txt, and favicon.ico return HTTP 200 on the www host. The llms.txt page should be plain text.
- Verify that /our_team returns a 301 to /about_us. The desired status for a missing URL is HTTP 404. The production catch-all currently redirects to an HTML error page that returns 200. Treat this as a known gap until verified on Amplify.
- Check the live canonical URL and title on the homepage and the three product pages. Submit the sitemap in Search Console after major URL changes. If a sitemap fetch fails, use **URL Inspection → Test Live URL** on the exact www sitemap address and inspect **Page fetch** before resubmitting. [Google sitemap troubleshooting](https://support.google.com/webmasters/answer/7451001?hl=en#sitemap_errors)

### Roll back

Redeploy the prior verified ZIP to the same Amplify branch and restore that release's rewrite rules if they changed. Repeat the production checklist. Keep the existing DNS settings during a code rollback. Change DNS only if DNS was the change that caused the incident.

## Recurring checks

- Monthly, review Search Console indexing, uptime, AWS costs, and browser test or dependency alerts. Use the existing AWS Budget alert when reviewing unexpected charges.
- Check prices, availability, installation details, and the brochure when products change. Update the product pages and [llms.txt](public/llms.txt) together. Publish product structured data only when its claims can be verified against visible product information.
- Preserve the ACM validation CNAME for managed certificate renewal. The desired apex behavior is a permanent HTTPS redirect from the bare hostname to the matching www URL. The apex still times out over public DNS. Coordinate that change at Hiox separately from deployment and leave the working www record intact.
- Run PageSpeed Insights on the homepage and a product page after changes to layout, assets, or scripts. Record mobile LCP, TBT, and CLS alongside the score so regressions have a starting point for diagnosis.

## Backend recovery

Keep the store API and device-control infrastructure in a separate recovery effort. Inventory and preserve the old EC2 disks and database backups. On isolated staging, verify account recovery, orders, checkout, contact submission, and device control before enabling production connections. Store secrets in backend configuration.
