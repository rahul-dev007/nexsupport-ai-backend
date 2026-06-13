export const generateLowStockAlertHtml = (
  products: any[]
) => {

  const productsHtml =
    products
      .map(
        (item) => `
          <tr>
            <td>${item.product.title}</td>
            <td>${item.color || "-"}</td>
            <td>${item.size || "-"}</td>
            <td>${item.stock}</td>
          </tr>
        `
      )
      .join("");

  return `
    <h1>⚠️ Low Stock Alert</h1>

    <p>
      Some products are running low.
    </p>

    <table border="1" cellpadding="8">
      <thead>
        <tr>
          <th>Product</th>
          <th>Color</th>
          <th>Size</th>
          <th>Stock</th>
        </tr>
      </thead>

      <tbody>
        ${productsHtml}
      </tbody>
    </table>
  `;
};