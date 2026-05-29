export const Category = {
  name: 'Category',
  resource: 'categories',
  table: 'Categories',
  pk: 'CategoryID',
  fields: [
    { column: 'Name', name: 'name', type: 'string', length: 100, required: true },
    { column: 'Description', name: 'description', type: 'string', length: 255 },
  ],
};
