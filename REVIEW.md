# Review walkthrough

## Five-minute demo

1. Start the app using the README. Show the ten seed rows and explain that they come from PostgreSQL through the API, not from a frontend array.
2. Search for `monitor` and select `Displays`. Change the sort to lowest price first. Switch to `Audio` to show the no-match state, then clear the filters.
3. Add a product. Point out that the table updates without a full page reload. Refresh once to confirm it was saved to PostgreSQL.
4. Show API-side validation independently of the form:

   ```sh
   curl -i http://localhost:3000/api/products \
     -H 'Content-Type: application/json' \
     -d '{"name":"Cable","category":"Accessories","price":-1}'
   ```

   Expect `400` and a readable error message.

## Be ready to explain

- **Why Zustand?** `lib/filters.js` holds only search text and selected category, as requested. Product rows, form fields and request statuses stay in the page component. Filters are combined with AND and the search compares names without case sensitivity.
- **How is the table updated?** The form sends a POST. After `201`, it prepends the returned row to local state and clears the active filters and sort so the saved row is immediately visible.
- **Why validate in more than one place?** HTML constraints guide users. The API validates direct requests. The database enforces non-null fields, field limits and a non-negative price for any writer.
- **Why parameterized SQL?** `$1`, `$2`, and `$3` bind input as values rather than SQL text. The `RETURNING` clause gives the UI the actual row written by PostgreSQL.
- **What happens when the API fails?** The listing has a retry state. A failed save keeps the form values for correction or retry. The API logs the underlying exception server-side and sends a generic message to the browser.

## Submit

Create an empty GitHub repository (no starter README), then run in this project, replacing `YOUR-ACCOUNT`:

```sh
git remote add origin https://github.com/YOUR-ACCOUNT/mini-product-listing.git
git push -u origin main
```

Use your normal GitHub authentication. Confirm the commits show up in the repository. Invite the reviewer named by HR in the repository's access settings, and send HR the repository URL by the deadline they gave you. The PDF itself gives neither the reviewer handle nor the exact deadline.
