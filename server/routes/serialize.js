export function toOrder(row, items = []) {
  return {
    id: row.id,
    orderNumber: row.order_number,
    status: row.status,
    paymentMethod: row.payment_method,
    customer: {
      name: row.customer_name,
      email: row.email,
      phone: row.phone,
      addressLine: row.address_line,
      city: row.city,
      state: row.state,
      pincode: row.pincode,
      notes: row.notes,
    },
    subtotalPaise: row.subtotal_paise,
    shippingPaise: row.shipping_paise,
    totalPaise: row.total_paise,
    createdAt: row.created_at,
    items: items.map((item) => ({
      slug: item.slug,
      name: item.product_name,
      unitPricePaise: item.unit_price_paise,
      quantity: item.quantity,
      lineTotalPaise: item.line_total_paise,
    })),
  };
}
