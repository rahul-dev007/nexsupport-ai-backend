export const generateDailyReportHtml = (
  summary: any,
  topProducts: any[]
) => {
  return `
    <h1>NexSupport Daily Report</h1>

    <h2>Users</h2>
    <p>Total Users: ${summary.users.total}</p>

    <h2>Products</h2>
    <p>Total Products: ${summary.products.total}</p>
    <p>Low Stock: ${summary.products.lowStock}</p>

    <h2>Orders</h2>
    <p>Total Orders: ${summary.orders.total}</p>
    <p>Delivered: ${summary.orders.delivered}</p>

    <h2>Revenue</h2>
    <p>Total Revenue: ৳${summary.revenue.total}</p>
    <p>Today's Revenue: ৳${summary.revenue.today}</p>

    <h2>Top Products</h2>

    <ul>
      ${topProducts
        .map(
          (item) => `
            <li>
              ${item.product.title}
              (${item.variant.color || "-"} /
              ${item.variant.size || "-"})
              - Sold: ${item.sold}
            </li>
          `
        )
        .join("")}
    </ul>
  `;
};