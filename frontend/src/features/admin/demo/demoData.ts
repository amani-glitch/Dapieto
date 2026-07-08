// Fixed, flattering sample data for the public read-only admin preview
// (`/demo/admin`). Nothing here touches the backend — it lets a visitor
// explore what the DaPietro admin space looks like without an account.
// Money is in integer minor units of the Tunisian dinar (1 DT = 100).
import type {
  BotConversation,
  BotConversationSummary,
  BotStats,
  CartItem,
  DashboardMetrics,
  Lead,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  User,
} from "@/types/api";

// Deterministic timestamps (no Date.now()) so the preview is stable.
const T = (iso: string) => iso;

export const demoMetrics: DashboardMetrics = {
  orders_today: 37,
  revenue_today_cents: 98400,
  active_orders: 6,
  total_orders: 1284,
  total_customers: 892,
  revenue_total_cents: 4218600,
  orders_by_status: [
    { status: "pending", count: 3 },
    { status: "preparing", count: 2 },
    { status: "out_for_delivery", count: 1 },
    { status: "delivered", count: 4 },
    { status: "completed", count: 24 },
    { status: "cancelled", count: 3 },
  ],
  top_products: [
    { product_id: "prod_pizza_margherita", name: "Marguerita Authentique", quantity: 210 },
    { product_id: "prod_pizza_tonno", name: "Al Tonno « La vita è Bella »", quantity: 176 },
    { product_id: "prod_pasta_carbonara", name: "Spaghetti Carbonara", quantity: 152 },
    { product_id: "prod_burger_dapietro", name: "DaPietro Burger", quantity: 138 },
    { product_id: "prod_dessert_tiramisu", name: "Tiramisu", quantity: 96 },
  ],
};

function item(name: string, qty: number, cents: number): CartItem {
  return {
    line_id: `line_${name.toLowerCase().replace(/\s+/g, "_")}`,
    product_id: `prod_${name.toLowerCase().replace(/\s+/g, "_")}`,
    name,
    size_id: "one",
    size_name: "Portion",
    toppings: [],
    quantity: qty,
    unit_price_cents: cents,
    line_total_cents: cents * qty,
  };
}

function order(
  id: string,
  name: string,
  email: string,
  status: OrderStatus,
  method: PaymentMethod,
  fulfillmentType: "delivery" | "pickup",
  paid: boolean,
  items: CartItem[],
  createdAt: string,
): Order {
  const subtotal = items.reduce((n, i) => n + i.line_total_cents, 0);
  const delivery = 0;
  return {
    id,
    user_id: `user_${id}`,
    customer_email: email,
    customer_name: name,
    items,
    subtotal_cents: subtotal,
    delivery_fee_cents: delivery,
    total_cents: subtotal + delivery,
    fulfillment: { type: fulfillmentType },
    status,
    payment: {
      method,
      status: paid ? "paid" : "pending",
      amount_paid_cents: paid ? subtotal + delivery : 0,
    },
    status_history: [{ status, at: createdAt, by: "system" }],
    created_at: createdAt,
  };
}

export const demoOrders: Order[] = [
  order("ord_a1b2c3d4", "Mohamed Ben Ali", "mohamed@example.com", "preparing", "cash_on_delivery", "delivery", false, [
    item("Marguerita Authentique", 2, 2000),
    item("Spaghetti Carbonara", 1, 2000),
  ], T("2026-07-02T11:42:00Z")),
  order("ord_e5f6g7h8", "Sarra Trabelsi", "sarra@example.com", "pending", "cash_on_delivery", "delivery", false, [
    item("DaPietro Burger", 1, 2400),
    item("Al Tonno", 1, 2800),
  ], T("2026-07-02T11:35:00Z")),
  order("ord_i9j0k1l2", "Youssef Gharbi", "youssef@example.com", "out_for_delivery", "cash_on_delivery", "delivery", false, [
    item("Penne Funghi & Pollo", 3, 2200),
  ], T("2026-07-02T11:12:00Z")),
  order("ord_m3n4o5p6", "Emna Bouazizi", "emna@example.com", "completed", "cash_on_delivery", "pickup", true, [
    item("Lasagne Bolognese", 1, 2400),
    item("Salade César", 2, 1600),
  ], T("2026-07-02T10:04:00Z")),
  order("ord_q7r8s9t0", "Aymen Jelassi", "aymen@example.com", "delivered", "cash_on_delivery", "delivery", true, [
    item("Quattro Staggioni", 1, 2600),
  ], T("2026-07-02T09:21:00Z")),
  order("ord_u1v2w3x4", "Nour Chebbi", "nour@example.com", "cancelled", "cash_on_delivery", "pickup", false, [
    item("Tiramisu", 1, 1200),
  ], T("2026-07-01T20:47:00Z")),
];

function product(
  id: string,
  name: string,
  description: string,
  category: string,
  fromCents: number,
  active: boolean,
): Product {
  return {
    id,
    name,
    description,
    category,
    image_url: null,
    is_active: active,
    base_price_cents: fromCents,
    sizes: [{ id: `${id}_one`, name: "Portion", price_cents: fromCents }],
    topping_groups: [],
    sort_order: 0,
  };
}

export const demoProducts: Product[] = [
  product("prod_pizza_margherita", "Marguerita Authentique", "Sauce tomate, mozzarella fior di latte, basilic frais.", "pizza", 2000, true),
  product("prod_pizza_tonno", "Al Tonno « La vita è Bella »", "Thon, oignons rouges, tomates, olives et mozzarella.", "pizza", 2800, true),
  product("prod_pasta_carbonara", "Spaghetti Carbonara", "Crème, œuf, pancetta de dinde et parmesan.", "pasta", 2000, true),
  product("prod_burger_dapietro", "DaPietro Burger", "Double cheddar, bacon de dinde et oignons confits.", "burger", 2400, true),
  product("prod_salade_cesar", "Salade César", "Poulet grillé, croûtons, parmesan et sauce César.", "salades", 1600, true),
  product("prod_dessert_fondant", "Fondant al Cioccolato", "Fondant tiède au cœur coulant.", "desserts", 1300, false),
];

function customer(id: string, name: string, email: string, joined: string): User {
  return {
    id,
    email,
    display_name: name,
    photo_url: null,
    role: "customer",
    addresses: [],
    preferences: { default_fulfillment: "delivery", marketing_opt_in: true, dietary: [] },
    created_at: joined,
  };
}

export const demoCustomers: User[] = [
  customer("user_1", "Mohamed Ben Ali", "mohamed@example.com", T("2026-05-18T09:00:00Z")),
  customer("user_2", "Sarra Trabelsi", "sarra@example.com", T("2026-05-22T14:30:00Z")),
  customer("user_3", "Youssef Gharbi", "youssef@example.com", T("2026-06-01T18:12:00Z")),
  customer("user_4", "Emna Bouazizi", "emna@example.com", T("2026-06-11T12:45:00Z")),
  customer("user_5", "Aymen Jelassi", "aymen@example.com", T("2026-06-20T20:05:00Z")),
  customer("user_6", "Nour Chebbi", "nour@example.com", T("2026-06-28T08:33:00Z")),
];

export const demoBotStats: BotStats = {
  total_conversations: 342,
  total_chats: 250,
  total_calls: 92,
  conversations_today: 18,
  calls_today: 5,
  total_messages: 2841,
  orders_via_bot: 64,
  top_tools: [
    { tool: "add_to_cart", count: 120 },
    { tool: "search_menu", count: 98 },
    { tool: "create_order", count: 64 },
    { tool: "track_order", count: 41 },
  ],
};

export const demoConversations: BotConversationSummary[] = [
  {
    id: "conv_1",
    channel: "chat",
    customer_email: "mohamed@example.com",
    anonymous: false,
    message_count: 8,
    tool_calls: ["search_menu", "add_to_cart", "create_order"],
    order_ids: ["ord_a1b2c3d4"],
    created_at: T("2026-07-02T11:38:00Z"),
  },
  {
    id: "conv_2",
    channel: "voice",
    anonymous: true,
    message_count: 12,
    tool_calls: ["search_menu", "add_to_cart"],
    order_ids: [],
    duration_seconds: 184,
    created_at: T("2026-07-02T11:05:00Z"),
  },
  {
    id: "conv_3",
    channel: "chat",
    anonymous: true,
    message_count: 5,
    tool_calls: ["track_order"],
    order_ids: [],
    created_at: T("2026-07-02T10:22:00Z"),
  },
  {
    id: "conv_4",
    channel: "voice",
    customer_email: "aymen@example.com",
    anonymous: false,
    message_count: 15,
    tool_calls: ["search_menu", "add_to_cart", "create_order"],
    order_ids: ["ord_q7r8s9t0"],
    duration_seconds: 241,
    created_at: T("2026-07-02T09:14:00Z"),
  },
];

const demoTranscripts: Record<string, BotConversation["messages"]> = {
  conv_1: [
    { role: "user", content: "Bonjour ! Vous avez la Marguerita ?" },
    { role: "assistant", content: "Oui — la Marguerita Authentique : sauce tomate, mozzarella fior di latte et basilic frais, à 20 DT." },
    { role: "user", content: "Deux Marguerita et des spaghetti carbonara." },
    { role: "assistant", content: "J'ai ajouté 2× Marguerita Authentique et 1× Spaghetti Carbonara. Livraison ou retrait ?" },
    { role: "user", content: "Livraison à Ennasr." },
    { role: "assistant", content: "Parfait — total 60.00 DT. Je valide la commande ?" },
    { role: "user", content: "Oui, allez-y." },
    { role: "assistant", content: "Commande #a1b2c3d4 enregistrée — la cuisine s'en occupe. Vous aurez le suivi en direct !" },
  ],
  conv_4: [
    { role: "assistant", content: "DaPietro à votre service — que puis-je pour vous aujourd'hui ?" },
    { role: "user", content: "Je voudrais une Quattro Staggioni à emporter." },
    { role: "assistant", content: "Une Quattro Staggioni, à emporter. Un dessert avec ?" },
    { role: "user", content: "Non merci." },
    { role: "assistant", content: "C'est noté — 26.00 DT, prête dans 20 minutes environ. Je valide." },
  ],
};

export function demoConversation(id: string): BotConversation {
  const summary =
    demoConversations.find((c) => c.id === id) ?? demoConversations[0];
  return { ...summary, messages: demoTranscripts[id] ?? [] };
}

export const demoLeads: Lead[] = [
  {
    id: "lead_1",
    name: "Skander Mansour",
    email: "skander@example.com",
    phone: "+216 22 345 678",
    company: "Anniversaire (25 pers.)",
    business_type: "Événement",
    interest: "custom",
    message: "Je souhaite organiser un anniversaire pour 25 personnes en salle samedi soir.",
    status: "new",
    source: "contact_form",
    created_at: T("2026-07-02T10:58:00Z"),
  },
  {
    id: "lead_2",
    name: "Ines Khelifi",
    email: "ines@example.com",
    business_type: "Traiteur",
    interest: "custom",
    message: "Besoin d'un devis traiteur pour un pot d'entreprise (pizzas et pâtes).",
    status: "contacted",
    source: "bot_chat",
    created_at: T("2026-07-01T16:20:00Z"),
  },
  {
    id: "lead_3",
    name: "Rania Sassi",
    email: "rania@example.com",
    phone: "+216 55 112 233",
    business_type: "Réservation",
    interest: "basic",
    message: "Une table pour 6 vendredi 20h à Ennasr, c'est possible ?",
    status: "won",
    source: "bot_voice",
    created_at: T("2026-06-29T13:05:00Z"),
  },
  {
    id: "lead_4",
    name: "Bilel Amri",
    email: "bilel@example.com",
    business_type: "Commande de groupe",
    interest: "unsure",
    status: "new",
    source: "contact_form",
    created_at: T("2026-06-28T09:41:00Z"),
  },
];
