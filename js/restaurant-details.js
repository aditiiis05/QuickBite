// ===============================
// Restaurant Details — Dynamic JS
// ===============================

(function () {

// -----------------------------------------------
// RESTAURANT DATABASE
// slug must match what restaurants.html sends:
// e.g. "Green Garden" → "green-garden"
// -----------------------------------------------
const RESTAURANTS = {

"green-garden": {
  name: "Green Garden", type: "veg", badgeLabel: "🟢 Veg",
  tagline: "🥗 Pure Veg • North Indian • Thali",
  rating: "4.9", time: "25 mins", price: "400",
  cover: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80",
  address: "FC Road, Pune, Maharashtra — 411004",
  hours: "Mon–Sun : 9:00 AM – 10:30 PM",
  phone: "+91 98001 11001", email: "greengarden@quickbite.com",
  delivery: "Free delivery above ₹249", offer: "15% off on orders above ₹499",
  menu: [
    { name:"Paneer Butter Masala", price:259, type:"veg", img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&q=80", desc:"Rich creamy tomato-based paneer curry." },
    { name:"Dal Tadka", price:179, type:"veg", img:"https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=500&q=80", desc:"Tempered yellow lentils with ghee and spices." },
    { name:"Veg Biryani", price:239, type:"veg", img:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&q=80", desc:"Fragrant basmati rice with seasonal vegetables." },
    { name:"Roti Basket", price:99, type:"veg", img:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80", desc:"Soft wheat rotis served with butter." },
    { name:"Mango Lassi", price:89, type:"veg", img:"https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80", desc:"Chilled yogurt-based mango drink." },
    { name:"Gulab Jamun", price:99, type:"veg", img:"https://images.unsplash.com/photo-1615361200141-f45040f367be?w=500&q=80", desc:"Soft milk-solid balls soaked in rose syrup." }
  ],
  reviews: [
    { name:"Anjali S", stars:5, text:"Best thali in town! Fresh and wholesome.", date:"1 day ago" },
    { name:"Rohit M", stars:5, text:"Dal tadka was absolutely divine. Will order again.", date:"3 days ago" },
    { name:"Priya K", stars:4, text:"Good portions and reasonable prices.", date:"1 week ago" }
  ]
},

"bbq-nation": {
  name: "BBQ Nation", type: "non-veg", badgeLabel: "🔴 Non-Veg",
  tagline: "🍗 Barbecue • Grill • Kebabs",
  rating: "4.8", time: "35 mins", price: "900",
  cover: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80",
  address: "Indiranagar, Bengaluru, Karnataka — 560038",
  hours: "Mon–Sun : 12:00 PM – 11:00 PM",
  phone: "+91 98002 22002", email: "bbqnation@quickbite.com",
  delivery: "Free delivery above ₹499", offer: "10% off on orders above ₹799",
  menu: [
    { name:"Chicken Tikka", price:349, type:"nonveg", img:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&q=80", desc:"Tender chicken marinated in smoky tandoori spices." },
    { name:"Mutton Seekh Kebab", price:399, type:"nonveg", img:"https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=500&q=80", desc:"Juicy minced mutton kebabs on skewers." },
    { name:"Grilled Fish", price:449, type:"nonveg", img:"https://images.unsplash.com/photo-1559847844-5315695dadae?w=500&q=80", desc:"Fresh catch marinated in herbs and grilled to perfection." },
    { name:"Paneer Tikka", price:299, type:"veg", img:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80", desc:"Smoky marinated paneer cubes fresh off the grill." },
    { name:"BBQ Platter", price:699, type:"nonveg", img:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80", desc:"Assorted BBQ meats with dips and salad." },
    { name:"Mint Lemonade", price:99, type:"veg", img:"https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=500&q=80", desc:"Refreshing lemon drink with fresh mint." }
  ],
  reviews: [
    { name:"Karan V", stars:5, text:"The BBQ platter is legendary. Must try!", date:"2 days ago" },
    { name:"Sneha R", stars:5, text:"Amazing grills, great ambiance and fast service.", date:"5 days ago" },
    { name:"Amit J", stars:4, text:"Good food but slightly expensive for the portions.", date:"2 weeks ago" }
  ]
},

"pizza-palace": {
  name: "Pizza Palace", type: "multi", badgeLabel: "🟠 Multi Cuisine",
  tagline: "🍕 Pizza • 🍝 Pasta • 🍔 Burgers",
  rating: "4.7", time: "30 mins", price: "700",
  cover: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80",
  address: "MG Road, Kolhapur, Maharashtra — 416001",
  hours: "Mon–Sun : 10:00 AM – 11:00 PM",
  phone: "+91 98003 33003", email: "pizzapalace@quickbite.com",
  delivery: "Free delivery above ₹299", offer: "20% off on orders above ₹599",
  menu: [
    { name:"Margherita Pizza", price:299, type:"veg", img:"https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&q=80", desc:"Classic tomato, mozzarella and fresh basil." },
    { name:"Farmhouse Pizza", price:399, type:"veg", img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80", desc:"Loaded with capsicum, corn, onion and mushrooms." },
    { name:"Chicken BBQ Pizza", price:499, type:"nonveg", img:"https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&q=80", desc:"Smoky BBQ sauce with grilled chicken and red onions." },
    { name:"White Sauce Pasta", price:249, type:"veg", img:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500&q=80", desc:"Creamy béchamel pasta with herbs and vegetables." },
    { name:"Chicken Burger", price:219, type:"nonveg", img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80", desc:"Crispy fried chicken with lettuce, cheese and sauce." },
    { name:"Garlic Bread", price:149, type:"veg", img:"https://images.unsplash.com/photo-1506280754576-f6fa8a873550?w=500&q=80", desc:"Toasted bread with garlic butter and herbs." },
    { name:"Cold Coffee", price:129, type:"veg", img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&q=80", desc:"Chilled blended coffee with a creamy milk foam." }
  ],
  reviews: [
    { name:"Rahul S", stars:5, text:"Amazing pizza! Fast delivery and hot food.", date:"2 days ago" },
    { name:"Priya P", stars:5, text:"Fresh ingredients and great flavors. Highly recommended!", date:"1 week ago" },
    { name:"Amit V", stars:4, text:"Reasonable prices and great service.", date:"2 weeks ago" },
    { name:"Sneha K", stars:5, text:"Loved the paneer tikka pizza! Packaging was neat.", date:"3 weeks ago" }
  ]
},

"biryani-house": {
  name: "Biryani House", type: "non-veg", badgeLabel: "🔴 Non-Veg",
  tagline: "🍛 Biryani • Mughlai • Kebabs",
  rating: "4.8", time: "28 mins", price: "650",
  cover: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=1200&q=80",
  address: "Abids, Hyderabad, Telangana — 500001",
  hours: "Mon–Sun : 11:00 AM – 11:00 PM",
  phone: "+91 98004 44004", email: "biryanihouse@quickbite.com",
  delivery: "Free delivery above ₹349", offer: "15% off on first order",
  menu: [
    { name:"Chicken Dum Biryani", price:299, type:"nonveg", img:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&q=80", desc:"Slow-cooked Hyderabadi dum biryani with tender chicken." },
    { name:"Mutton Biryani", price:349, type:"nonveg", img:"https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&q=80", desc:"Rich and aromatic mutton biryani with saffron rice." },
    { name:"Veg Biryani", price:229, type:"veg", img:"https://images.unsplash.com/photo-1552611052-33e04de081de?w=500&q=80", desc:"Fragrant basmati with seasonal vegetables and whole spices." },
    { name:"Chicken Korma", price:279, type:"nonveg", img:"https://images.unsplash.com/photo-1604152135912-04a022e23696?w=500&q=80", desc:"Mild and creamy Mughlai-style chicken curry." },
    { name:"Raita", price:59, type:"veg", img:"https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80", desc:"Chilled yogurt with cucumber and cumin." },
    { name:"Shahi Tukda", price:129, type:"veg", img:"https://images.unsplash.com/photo-1615361200141-f45040f367be?w=500&q=80", desc:"Royal bread pudding in rich milk and saffron." }
  ],
  reviews: [
    { name:"Faizan A", stars:5, text:"Best biryani I've ever had. Perfectly cooked!", date:"1 day ago" },
    { name:"Divya N", stars:5, text:"The mutton biryani is absolutely divine.", date:"4 days ago" },
    { name:"Ravi K", stars:4, text:"Great flavors, generous portions. Will order again.", date:"1 week ago" }
  ]
},

"south-delight": {
  name: "South Delight", type: "veg", badgeLabel: "🟢 Veg",
  tagline: "🥞 Dosa • Idli • South Indian",
  rating: "4.9", time: "20 mins", price: "350",
  cover: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200&q=80",
  address: "T Nagar, Chennai, Tamil Nadu — 600017",
  hours: "Mon–Sun : 7:00 AM – 10:00 PM",
  phone: "+91 98005 55005", email: "southdelight@quickbite.com",
  delivery: "Free delivery above ₹199", offer: "Buy 2 get 1 free on dosas",
  menu: [
    { name:"Masala Dosa", price:89, type:"veg", img:"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&q=80", desc:"Crispy dosa filled with spiced potato masala." },
    { name:"Idli Sambar", price:69, type:"veg", img:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&q=80", desc:"Soft steamed idlis with piping hot sambar and chutneys." },
    { name:"Rava Dosa", price:99, type:"veg", img:"https://images.unsplash.com/photo-1551183053-bf91798d047e?w=500&q=80", desc:"Thin crispy semolina dosa with coconut chutney." },
    { name:"Medu Vada", price:79, type:"veg", img:"https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500&q=80", desc:"Crispy lentil donuts served with sambar." },
    { name:"Filter Coffee", price:49, type:"veg", img:"https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&q=80", desc:"Traditional South Indian filter coffee." },
    { name:"Pongal", price:89, type:"veg", img:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80", desc:"Comfort rice and lentil dish with ghee and pepper." }
  ],
  reviews: [
    { name:"Lakshmi R", stars:5, text:"Best masala dosa! Crispy and perfectly filled.", date:"1 day ago" },
    { name:"Suresh P", stars:5, text:"Authentic South Indian taste. Filter coffee is a must!", date:"3 days ago" },
    { name:"Meena V", stars:5, text:"Value for money and super quick delivery.", date:"1 week ago" }
  ]
},

"tandoori-point": {
  name: "Tandoori Point", type: "non-veg", badgeLabel: "🔴 Non-Veg",
  tagline: "🍗 Tandoori • Kebabs • Grills",
  rating: "4.7", time: "30 mins", price: "800",
  cover: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=1200&q=80",
  address: "Connaught Place, New Delhi — 110001",
  hours: "Mon–Sun : 12:00 PM – 11:30 PM",
  phone: "+91 98006 66006", email: "tandooripoint@quickbite.com",
  delivery: "Free delivery above ₹399", offer: "20% off on weekends",
  menu: [
    { name:"Chicken Tandoori", price:329, type:"nonveg", img:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&q=80", desc:"Classic tandoor-roasted chicken with smoky aroma." },
    { name:"Seekh Kebab", price:299, type:"nonveg", img:"https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=500&q=80", desc:"Spiced minced chicken skewers from the tandoor." },
    { name:"Paneer Tikka", price:279, type:"veg", img:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80", desc:"Smoky marinated paneer with bell peppers." },
    { name:"Tandoori Roti", price:39, type:"veg", img:"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80", desc:"Fresh whole wheat bread from the clay oven." },
    { name:"Butter Chicken", price:319, type:"nonveg", img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&q=80", desc:"Velvety tomato-butter chicken curry." },
    { name:"Lassi", price:89, type:"veg", img:"https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80", desc:"Thick sweet yogurt drink, classic Punjabi style." }
  ],
  reviews: [
    { name:"Navneet S", stars:5, text:"Best tandoori chicken in the city, hands down!", date:"2 days ago" },
    { name:"Geeta M", stars:4, text:"Paneer tikka was excellent. Slightly slow delivery.", date:"5 days ago" },
    { name:"Rajesh T", stars:5, text:"Authentic Punjabi flavors. Butter chicken is a winner.", date:"2 weeks ago" }
  ]
},
"burger-house": {
  name: "Burger House", type: "multi", badgeLabel: "🟠 Multi Cuisine",
  tagline: "🍔 Burgers • 🌮 Wraps • Fast Food",
  rating: "4.5", time: "22 mins", price: "450",
  cover: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=80",
  address: "Bandra West, Mumbai, Maharashtra — 400050",
  hours: "Mon–Sun : 10:00 AM – 12:00 AM",
  phone: "+91 98007 77007", email: "burgerhouse@quickbite.com",
  delivery: "Free delivery above ₹249", offer: "Buy 2 burgers get fries free",
  menu: [
    { name:"Classic Veg Burger", price:149, type:"veg", img:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80", desc:"Crunchy veggie patty with fresh lettuce and cheese." },
    { name:"Chicken Burger", price:219, type:"nonveg", img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80", desc:"Crispy fried chicken with coleslaw and special sauce." },
    { name:"Double Smash Burger", price:299, type:"nonveg", img:"https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=500&q=80", desc:"Double smashed beef patty with caramelized onions." },
    { name:"Loaded Fries", price:129, type:"veg", img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&q=80", desc:"Crispy fries topped with cheese sauce and jalapeños." },
    { name:"Chicken Wrap", price:189, type:"nonveg", img:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&q=80", desc:"Grilled chicken with veggies rolled in a soft tortilla." },
    { name:"Cold Brew", price:119, type:"veg", img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80", desc:"Smooth slow-brewed cold coffee." }
  ],
  reviews: [
    { name:"Arjun B", stars:5, text:"Double smash burger is INCREDIBLE. Best in Mumbai!", date:"1 day ago" },
    { name:"Pooja S", stars:4, text:"Crispy fries and quick delivery. Good value.", date:"4 days ago" },
    { name:"Nikhil G", stars:5, text:"The chicken wrap was fresh and filling.", date:"1 week ago" }
  ]
},

"seafood-hub": {
  name: "Seafood Hub", type: "non-veg", badgeLabel: "🔴 Non-Veg",
  tagline: "🦐 Seafood • Coastal • Goa Style",
  rating: "4.8", time: "40 mins", price: "1000",
  cover: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=1200&q=80",
  address: "Calangute, Goa — 403516",
  hours: "Mon–Sun : 12:00 PM – 11:00 PM",
  phone: "+91 98008 88008", email: "seafoodhub@quickbite.com",
  delivery: "Free delivery above ₹599", offer: "10% off on orders above ₹999",
  menu: [
    { name:"Grilled Prawns", price:449, type:"nonveg", img:"https://images.unsplash.com/photo-1559847844-5315695dadae?w=500&q=80", desc:"Juicy tiger prawns grilled with coastal spices." },
    { name:"Fish Curry Rice", price:299, type:"nonveg", img:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80", desc:"Classic Goan fish curry with steamed rice." },
    { name:"Crab Masala", price:549, type:"nonveg", img:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80", desc:"Freshly caught crab in spicy coastal masala." },
    { name:"Calamari Rings", price:349, type:"nonveg", img:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80", desc:"Crispy fried squid rings with dipping sauce." },
    { name:"Prawn Biryani", price:399, type:"nonveg", img:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&q=80", desc:"Aromatic biryani cooked with fresh prawns." },
    { name:"Coconut Water", price:79, type:"veg", img:"https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=500&q=80", desc:"Fresh tender coconut water, naturally chilled." }
  ],
  reviews: [
    { name:"Sameer D", stars:5, text:"Freshest seafood I've ever had delivered. Outstanding!", date:"2 days ago" },
    { name:"Clara F", stars:5, text:"The crab masala is a work of art.", date:"5 days ago" },
    { name:"Rohan P", stars:4, text:"Great food but delivery took a bit longer.", date:"2 weeks ago" }
  ]
},
"spice-kitchen": {
  name: "Spice Kitchen", type: "veg", badgeLabel: "🟢 Veg",
  tagline: "🥘 Indian Veg • Rajasthani • Thali",
  rating: "4.6", time: "27 mins", price: "500",
  cover: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&q=80",
  address: "MI Road, Jaipur, Rajasthan — 302001",
  hours: "Mon–Sun : 9:00 AM – 10:00 PM",
  phone: "+91 98009 99009", email: "spicekitchen@quickbite.com",
  delivery: "Free delivery above ₹299", offer: "Grand Rajasthani Thali at ₹249",
  menu: [
    { name:"Rajasthani Thali", price:249, type:"veg", img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80", desc:"Complete thali with dal baati, churma, kadhi and more." },
    { name:"Dal Baati Churma", price:199, type:"veg", img:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&q=80", desc:"Classic Rajasthani baked baati with dal and sweet churma." },
    { name:"Gatte ki Sabzi", price:169, type:"veg", img:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80", desc:"Gram flour dumplings in a tangy yogurt curry." },
    { name:"Ker Sangri", price:179, type:"veg", img:"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80", desc:"Traditional desert beans and berries stir-fry." },
    { name:"Ghevar", price:129, type:"veg", img:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500&q=80", desc:"Honeycomb dessert dipped in sugar syrup and rabdi." },
    { name:"Chaas", price:49, type:"veg", img:"https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80", desc:"Spiced buttermilk — the classic summer cooler." }
  ],
  reviews: [
    { name:"Vijay S", stars:5, text:"Dal baati churma took me straight back to Jaipur!", date:"1 day ago" },
    { name:"Nisha B", stars:4, text:"Authentic Rajasthani flavors at a great price.", date:"3 days ago" },
    { name:"Arun G", stars:5, text:"The thali is massive and absolutely delicious.", date:"2 weeks ago" }
  ]
},

"chinese-wok": {
  name: "Chinese Wok", type: "multi", badgeLabel: "🟠 Multi Cuisine",
  tagline: "🍜 Chinese • Noodles • Dimsum",
  rating: "4.6", time: "32 mins", price: "550",
  cover: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=1200&q=80",
  address: "Lajpat Nagar, New Delhi — 110024",
  hours: "Mon–Sun : 11:00 AM – 11:30 PM",
  phone: "+91 98010 10010", email: "chinesewok@quickbite.com",
  delivery: "Free delivery above ₹299", offer: "15% off on orders above ₹499",
  menu: [
    { name:"Hakka Noodles", price:189, type:"veg", img:"https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&q=80", desc:"Stir-fried noodles with fresh vegetables and soy sauce." },
    { name:"Chicken Fried Rice", price:219, type:"nonveg", img:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&q=80", desc:"Wok-tossed rice with egg, chicken and vegetables." },
    { name:"Veg Dimsum", price:179, type:"veg", img:"https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&q=80", desc:"Steamed vegetable dumplings with spicy dipping sauce." },
    { name:"Chicken Manchurian", price:249, type:"nonveg", img:"https://images.unsplash.com/photo-1604152135912-04a022e23696?w=500&q=80", desc:"Crispy chicken balls in tangy manchurian gravy." },
    { name:"Spring Rolls", price:149, type:"veg", img:"https://images.unsplash.com/photo-1506280754576-f6fa8a873550?w=500&q=80", desc:"Crispy rolls stuffed with spiced vegetables." },
    { name:"Hot & Sour Soup", price:129, type:"veg", img:"https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80", desc:"Tangy soup with mushrooms, tofu and cornstarch." }
  ],
  reviews: [
    { name:"Tina W", stars:5, text:"Best Chinese food in Delhi! Dimsum is a must-order.", date:"2 days ago" },
    { name:"Rahul C", stars:4, text:"Manchurian was spot on. Quick delivery.", date:"6 days ago" },
    { name:"Ananya S", stars:5, text:"Hakka noodles reminded me of Beijing trip!", date:"3 weeks ago" }
  ]
},
"punjabi-dhaba": {
  name: "Punjabi Dhaba", type: "veg", badgeLabel: "🟢 Veg",
  tagline: "🫓 Dal Makhani • Punjabi • Dhaba Style",
  rating: "4.7", time: "25 mins", price: "450",
  cover: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=80",
  address: "Amritsar, Punjab — 143001",
  hours: "Mon–Sun : 8:00 AM – 11:00 PM",
  phone: "+91 98011 11011", email: "punjabdhaba@quickbite.com",
  delivery: "Free delivery above ₹249", offer: "Free lassi on orders above ₹399",
  menu: [
    { name:"Dal Makhani", price:199, type:"veg", img:"https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=500&q=80", desc:"Slow-cooked black lentils with butter and cream." },
    { name:"Amritsari Kulcha", price:89, type:"veg", img:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80", desc:"Flaky stuffed kulcha served with chole and chutney." },
    { name:"Sarson ka Saag", price:179, type:"veg", img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80", desc:"Classic Punjabi mustard greens with makke ki roti." },
    { name:"Paneer Lababdar", price:239, type:"veg", img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&q=80", desc:"Rich onion-tomato gravy with fresh cottage cheese." },
    { name:"Sweet Lassi", price:79, type:"veg", img:"https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80", desc:"Chilled thick sweetened yogurt drink." },
    { name:"Pinni", price:99, type:"veg", img:"https://images.unsplash.com/photo-1615361200141-f45040f367be?w=500&q=80", desc:"Traditional Punjabi wheat flour sweet with dry fruits." }
  ],
  reviews: [
    { name:"Harpreet K", stars:5, text:"Dal makhani is exactly like my nani used to make!", date:"1 day ago" },
    { name:"Simran B", stars:5, text:"Kulcha was flaky and perfectly spiced.", date:"4 days ago" },
    { name:"Mandeep G", stars:4, text:"Good dhaba food with generous portions.", date:"2 weeks ago" }
  ]
},

"chicken-republic": {
  name: "Chicken Republic", type: "non-veg", badgeLabel: "🔴 Non-Veg",
  tagline: "🍗 Fried Chicken • Wings • Fast Food",
  rating: "4.5", time: "25 mins", price: "600",
  cover: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=1200&q=80",
  address: "Koramangala, Bengaluru, Karnataka — 560034",
  hours: "Mon–Sun : 11:00 AM – 12:00 AM",
  phone: "+91 98012 12012", email: "chickenrepublic@quickbite.com",
  delivery: "Free delivery above ₹299", offer: "10 wings for ₹299 on Tuesdays",
  menu: [
    { name:"Crispy Fried Chicken", price:249, type:"nonveg", img:"https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=500&q=80", desc:"Extra crispy golden fried chicken with coleslaw." },
    { name:"Buffalo Wings", price:299, type:"nonveg", img:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&q=80", desc:"Spicy buffalo-glazed chicken wings with blue cheese dip." },
    { name:"Chicken Popcorn", price:179, type:"nonveg", img:"https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80", desc:"Bite-sized crispy chicken nuggets." },
    { name:"Grilled Chicken Sandwich", price:219, type:"nonveg", img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80", desc:"Grilled chicken breast with fresh veggies on brioche." },
    { name:"Loaded Cheese Fries", price:149, type:"veg", img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&q=80", desc:"Golden fries drizzled with cheddar cheese sauce." },
    { name:"Oreo Shake", price:149, type:"veg", img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&q=80", desc:"Thick Oreo cookie milkshake with whipped cream." }
  ],
  reviews: [
    { name:"Aditya R", stars:5, text:"Wings are absolutely fire! Best in Bangalore!", date:"2 days ago" },
    { name:"Kavya M", stars:4, text:"Crispy chicken was great, fries were perfect.", date:"6 days ago" },
    { name:"Sanjay T", stars:5, text:"Popcorn chicken is my go-to snack now.", date:"1 week ago" }
  ]
},
"healthy-bowl": {
  name: "Healthy Bowl", type: "veg", badgeLabel: "🟢 Veg",
  tagline: "🥑 Salads • Smoothies • Vegan",
  rating: "4.8", time: "18 mins", price: "550",
  cover: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80",
  address: "Jubilee Hills, Hyderabad, Telangana — 500033",
  hours: "Mon–Sat : 8:00 AM – 9:00 PM",
  phone: "+91 98013 13013", email: "healthybowl@quickbite.com",
  delivery: "Free delivery above ₹349", offer: "Free smoothie on orders above ₹599",
  menu: [
    { name:"Quinoa Buddha Bowl", price:299, type:"veg", img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80", desc:"Quinoa with roasted veggies, avocado and tahini dressing." },
    { name:"Green Detox Smoothie", price:179, type:"veg", img:"https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&q=80", desc:"Spinach, banana, apple and ginger blended smoothie." },
    { name:"Avocado Toast", price:219, type:"veg", img:"https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=500&q=80", desc:"Multigrain toast with smashed avocado and chilli flakes." },
    { name:"Greek Salad", price:199, type:"veg", img:"https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&q=80", desc:"Fresh cucumber, tomato, olives and feta cheese." },
    { name:"Protein Wrap", price:249, type:"veg", img:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&q=80", desc:"Whole wheat wrap with tofu, veggies and hummus." },
    { name:"Acai Bowl", price:269, type:"veg", img:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&q=80", desc:"Frozen acai blended base topped with granola and fruits." }
  ],
  reviews: [
    { name:"Nandita S", stars:5, text:"Finally a healthy option that actually tastes amazing!", date:"1 day ago" },
    { name:"Varun K", stars:5, text:"Buddha bowl is my weekly staple. So fresh!", date:"3 days ago" },
    { name:"Ishita P", stars:4, text:"Great smoothies. Delivery is always on time.", date:"1 week ago" }
  ]
},

"mughal-feast": {
  name: "Mughal Feast", type: "non-veg", badgeLabel: "🔴 Non-Veg",
  tagline: "🍖 Mughlai • Nihari • Korma • Biryani",
  rating: "4.9", time: "38 mins", price: "950",
  cover: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80",
  address: "Old Delhi, Delhi — 110006",
  hours: "Mon–Sun : 11:00 AM – 11:00 PM",
  phone: "+91 98014 14014", email: "mughalfeast@quickbite.com",
  delivery: "Free delivery above ₹499", offer: "Royal Feast combo at ₹799 for two",
  menu: [
    { name:"Nihari", price:389, type:"nonveg", img:"https://images.unsplash.com/photo-1604152135912-04a022e23696?w=500&q=80", desc:"Slow-cooked beef stew simmered overnight with spices." },
    { name:"Mutton Korma", price:349, type:"nonveg", img:"https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=500&q=80", desc:"Royal Mughlai mutton in rich almond and cream sauce." },
    { name:"Chicken Changezi", price:319, type:"nonveg", img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&q=80", desc:"Whole chicken cooked in spiced tomato-cream gravy." },
    { name:"Shahi Paneer", price:289, type:"veg", img:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80", desc:"Paneer in a luxurious saffron and cream sauce." },
    { name:"Warqi Paratha", price:59, type:"veg", img:"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80", desc:"Layered flaky bread, perfect with all gravies." },
    { name:"Phirni", price:119, type:"veg", img:"https://images.unsplash.com/photo-1615361200141-f45040f367be?w=500&q=80", desc:"Chilled rice pudding with saffron and pistachios." }
  ],
  reviews: [
    { name:"Tariq H", stars:5, text:"The nihari is legendary. Worth every rupee!", date:"1 day ago" },
    { name:"Zoya M", stars:5, text:"Authentic Mughlai flavors, generous portions.", date:"3 days ago" },
    { name:"Kabir A", stars:5, text:"Best mutton korma in Delhi, no question.", date:"1 week ago" }
  ]
},
"the-grand-table": {
  name: "The Grand Table", type: "multi", badgeLabel: "🟠 Multi Cuisine",
  tagline: "🍽️ Continental • Fine Dining • Western",
  rating: "4.9", time: "45 mins", price: "1500",
  cover: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
  address: "Banjara Hills, Hyderabad, Telangana — 500034",
  hours: "Mon–Sun : 12:00 PM – 11:00 PM",
  phone: "+91 98015 15015", email: "grandtable@quickbite.com",
  delivery: "Free delivery above ₹999", offer: "Complimentary dessert on orders above ₹1499",
  menu: [
    { name:"Grilled Salmon", price:699, type:"nonveg", img:"https://images.unsplash.com/photo-1559847844-5315695dadae?w=500&q=80", desc:"Atlantic salmon fillet with lemon butter sauce." },
    { name:"Chicken Cordon Bleu", price:599, type:"nonveg", img:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&q=80", desc:"Stuffed chicken breast with ham, cheese and breadcrumbs." },
    { name:"Mushroom Risotto", price:449, type:"veg", img:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500&q=80", desc:"Creamy Italian risotto with wild mushrooms and parmesan." },
    { name:"Beef Tenderloin", price:899, type:"nonveg", img:"https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=500&q=80", desc:"Premium tenderloin steak with red wine reduction." },
    { name:"Caesar Salad", price:299, type:"veg", img:"https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&q=80", desc:"Romaine lettuce, croutons, parmesan and Caesar dressing." },
    { name:"Tiramisu", price:249, type:"veg", img:"https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80", desc:"Classic Italian espresso-soaked layered dessert." }
  ],
  reviews: [
    { name:"Aditi R", stars:5, text:"Fine dining at its best. The salmon was perfect.", date:"3 days ago" },
    { name:"Vikram S", stars:5, text:"Exceptional food and presentation. Worth every penny.", date:"1 week ago" },
    { name:"Nisha M", stars:4, text:"Great ambiance and quality. Delivery packaging was elegant.", date:"2 weeks ago" }
  ]
},

"jain-rasoi": {
  name: "Jain Rasoi", type: "veg", badgeLabel: "🟢 Veg",
  tagline: "🫕 Jain • Pure Veg • Gujarati",
  rating: "4.7", time: "22 mins", price: "380",
  cover: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1200&q=80",
  address: "CG Road, Ahmedabad, Gujarat — 380006",
  hours: "Mon–Sun : 9:00 AM – 9:30 PM",
  phone: "+91 98016 16016", email: "jainrasoi@quickbite.com",
  delivery: "Free delivery above ₹249", offer: "Full Gujarati Thali at ₹199",
  menu: [
    { name:"Gujarati Thali", price:199, type:"veg", img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80", desc:"Complete thali with dal, sabzi, roti, rice, kadhi and farsan." },
    { name:"Dhokla", price:89, type:"veg", img:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80", desc:"Steamed fermented chickpea flour cake with green chutney." },
    { name:"Jain Pav Bhaji", price:129, type:"veg", img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&q=80", desc:"Classic pav bhaji made without onion, garlic or potato." },
    { name:"Handvo", price:109, type:"veg", img:"https://images.unsplash.com/photo-1551183053-bf91798d047e?w=500&q=80", desc:"Baked savory lentil and vegetable cake." },
    { name:"Mohanthal", price:119, type:"veg", img:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500&q=80", desc:"Rich gram flour fudge with ghee and cardamom." },
    { name:"Chaas", price:39, type:"veg", img:"https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80", desc:"Light spiced buttermilk, a Gujarati staple." }
  ],
  reviews: [
    { name:"Hetal S", stars:5, text:"Best Jain food I've found on any app. So authentic!", date:"2 days ago" },
    { name:"Bimal P", stars:5, text:"Thali is incredible value. Fresh every time.", date:"5 days ago" },
    { name:"Asha J", stars:4, text:"Great dhokla! Delivery was prompt.", date:"1 week ago" }
  ]
},
"fish-grill": {
  name: "Fish & Grill", type: "non-veg", badgeLabel: "🔴 Non-Veg",
  tagline: "🐟 Fish Fry • Grilled Seafood • Coastal",
  rating: "4.6", time: "35 mins", price: "750",
  cover: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80",
  address: "Mangalore, Karnataka — 575001",
  hours: "Mon–Sun : 11:00 AM – 10:30 PM",
  phone: "+91 98017 17017", email: "fishgrill@quickbite.com",
  delivery: "Free delivery above ₹449", offer: "Combo platter for ₹599",
  menu: [
    { name:"Mangalore Fish Fry", price:349, type:"nonveg", img:"https://images.unsplash.com/photo-1559847844-5315695dadae?w=500&q=80", desc:"Pomfret coated in Mangalorean spice paste and shallow fried." },
    { name:"Grilled Surmai", price:399, type:"nonveg", img:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80", desc:"Kingfish marinated in coastal spices and char-grilled." },
    { name:"Prawn Tawa Masala", price:369, type:"nonveg", img:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80", desc:"Juicy prawns cooked on a tawa with masala and curry leaves." },
    { name:"Fish Biryani", price:329, type:"nonveg", img:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&q=80", desc:"Fragrant biryani layered with marinated fish." },
    { name:"Stuffed Squid", price:419, type:"nonveg", img:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80", desc:"Whole squid stuffed with spiced prawn and masala." },
    { name:"Neer Dosa", price:79, type:"veg", img:"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&q=80", desc:"Lacy rice flour crepes, perfect with fish curries." }
  ],
  reviews: [
    { name:"Shiva K", stars:5, text:"Mangalore fish fry is the BEST. Crispy and spicy!", date:"1 day ago" },
    { name:"Anita D", stars:5, text:"Prawn tawa masala was finger-licking good.", date:"4 days ago" },
    { name:"Ramesh B", stars:4, text:"Fresh fish, good flavors. Will definitely order again.", date:"2 weeks ago" }
  ]
},

"cafe-mocha": {
  name: "Cafe Mocha", type: "multi", badgeLabel: "🟠 Multi Cuisine",
  tagline: "☕ Cafe • Sandwiches • Desserts • Coffee",
  rating: "4.5", time: "20 mins", price: "500",
  cover: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=1200&q=80",
  address: "Koregaon Park, Pune, Maharashtra — 411001",
  hours: "Mon–Sun : 8:00 AM – 11:00 PM",
  phone: "+91 98018 18018", email: "cafemocha@quickbite.com",
  delivery: "Free delivery above ₹299", offer: "Buy 2 coffees get 1 free",
  menu: [
    { name:"Mocha Latte", price:179, type:"veg", img:"https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&q=80", desc:"Rich espresso with chocolate and steamed milk." },
    { name:"Cold Brew", price:159, type:"veg", img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80", desc:"12-hour cold-steeped coffee, smooth and refreshing." },
    { name:"Club Sandwich", price:229, type:"veg", img:"https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80", desc:"Triple-decker toasted sandwich with veggies and cheese." },
    { name:"Chicken Pesto Sandwich", price:259, type:"nonveg", img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80", desc:"Grilled chicken with basil pesto and fresh tomatoes." },
    { name:"Chocolate Brownie", price:149, type:"veg", img:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&q=80", desc:"Warm fudgy brownie served with vanilla ice cream." },
    { name:"Cheesecake", price:199, type:"veg", img:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80", desc:"New York style baked cheesecake with berry compote." }
  ],
  reviews: [
    { name:"Shruti P", stars:5, text:"Best mocha in Pune! I come here every weekend.", date:"1 day ago" },
    { name:"Rohan K", stars:4, text:"Great sandwiches and cozy vibe. Brownie was amazing.", date:"4 days ago" },
    { name:"Neha S", stars:5, text:"Cold brew is just perfect. Quick delivery too!", date:"1 week ago" }
  ]
},
"sweet-treats": {
  name: "Sweet Treats", type: "veg", badgeLabel: "🟢 Veg",
  tagline: "🍮 Desserts • Mithai • Ice Cream",
  rating: "4.8", time: "15 mins", price: "300",
  cover: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=1200&q=80",
  address: "Chandni Chowk, Delhi — 110006",
  hours: "Mon–Sun : 9:00 AM – 10:00 PM",
  phone: "+91 98019 19019", email: "sweettreats@quickbite.com",
  delivery: "Free delivery above ₹199", offer: "Festival special combos — 30% off",
  menu: [
    { name:"Gulab Jamun", price:99, type:"veg", img:"https://images.unsplash.com/photo-1615361200141-f45040f367be?w=500&q=80", desc:"Soft milk-solid balls soaked in saffron rose syrup." },
    { name:"Rasmalai", price:129, type:"veg", img:"https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80", desc:"Soft cottage cheese discs in chilled saffron milk." },
    { name:"Gajar Halwa", price:119, type:"veg", img:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&q=80", desc:"Slow-cooked carrot pudding with ghee and nuts." },
    { name:"Kaju Katli", price:149, type:"veg", img:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500&q=80", desc:"Premium cashew fudge diamond slices." },
    { name:"Kulfi", price:89, type:"veg", img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&q=80", desc:"Creamy Indian ice cream on a stick with pistachio." },
    { name:"Chocolate Truffle", price:159, type:"veg", img:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80", desc:"Rich dark chocolate truffle cake slice." }
  ],
  reviews: [
    { name:"Kavita R", stars:5, text:"Rasmalai was heavenly! Best sweet shop online.", date:"2 days ago" },
    { name:"Deepak S", stars:5, text:"Kaju katli was fresh and perfectly sweet.", date:"5 days ago" },
    { name:"Sunita M", stars:4, text:"Great variety of sweets, well-packaged.", date:"2 weeks ago" }
  ]
},
"steak-more": {
  name: "Steak & More", type: "non-veg", badgeLabel: "🔴 Non-Veg",
  tagline: "🥩 Steaks • Grills • Western",
  rating: "4.7", time: "40 mins", price: "1200",
  cover: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=1200&q=80",
  address: "MG Road, Bengaluru, Karnataka — 560001",
  hours: "Mon–Sun : 12:00 PM – 11:30 PM",
  phone: "+91 98020 20020", email: "steakmore@quickbite.com",
  delivery: "Free delivery above ₹799", offer: "Surf & Turf combo at ₹1199",
  menu: [
    { name:"Ribeye Steak", price:849, type:"nonveg", img:"https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=500&q=80", desc:"Prime ribeye grilled to your choice, with garlic butter." },
    { name:"Tenderloin Filet", price:949, type:"nonveg", img:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80", desc:"Lean and tender filet with mushroom demi-glace." },
    { name:"BBQ Pork Ribs", price:749, type:"nonveg", img:"https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80", desc:"Fall-off-the-bone ribs with smoky BBQ glaze." },
    { name:"Lamb Chops", price:899, type:"nonveg", img:"https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=500&q=80", desc:"Herb-marinated lamb chops, pan-seared to perfection." },
    { name:"Mac & Cheese", price:299, type:"veg", img:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500&q=80", desc:"Creamy baked macaroni with three-cheese blend." },
    { name:"Red Velvet Cake", price:249, type:"veg", img:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500&q=80", desc:"Classic red velvet layer cake with cream cheese frosting." }
  ],
  reviews: [
    { name:"Chris F", stars:5, text:"Best steak I've had outside of a 5-star! Incredible.", date:"1 day ago" },
    { name:"Meera V", stars:5, text:"Tenderloin was butter soft. Packaging kept it warm.", date:"3 days ago" },
    { name:"Aryan S", stars:4, text:"Excellent flavors. Pricey but totally worth it.", date:"2 weeks ago" }
  ]
}

}; // end RESTAURANTS


// -----------------------------------------------
// READ URL PARAM
// -----------------------------------------------
const params = new URLSearchParams(window.location.search);
const slug   = (params.get("restaurant") || "pizza-palace").toLowerCase();
const data   = RESTAURANTS[slug];

if (!data) {
    document.body.innerHTML = '<div style="text-align:center;padding:100px 20px;font-family:Poppins,sans-serif;"><h2>Restaurant not found.</h2><a href="restaurants.html" style="color:#ff6b35;">← Back to Restaurants</a></div>';
    return;
}

// -----------------------------------------------
// UPDATE PAGE TITLE + BREADCRUMB
// -----------------------------------------------
document.title = data.name + " | QuickBite";
const breadcrumb = document.getElementById("breadcrumb-name");
if (breadcrumb) breadcrumb.textContent = data.name;

// -----------------------------------------------
// HERO SECTION
// -----------------------------------------------
const coverImg = document.getElementById("rd-cover-img");
if (coverImg) { coverImg.src = data.cover; coverImg.alt = data.name; }

const badgeEl = document.getElementById("rd-badge");
if (badgeEl) {
    badgeEl.textContent = data.badgeLabel;
    badgeEl.className = "rd-badge " + (data.type === "veg" ? "veg-badge" : data.type === "non-veg" ? "nonveg-badge" : "multi-badge");
}

const nameEl    = document.getElementById("rd-name");
const taglineEl = document.getElementById("rd-tagline");
const ratingEl  = document.getElementById("rd-rating");
const timeEl    = document.getElementById("rd-time");
const priceEl   = document.getElementById("rd-price");

if (nameEl)    nameEl.textContent    = data.name;
if (taglineEl) taglineEl.textContent = data.tagline;
if (ratingEl)  ratingEl.innerHTML   = data.rating + ' <small>Rating</small>';
if (timeEl)    timeEl.innerHTML     = data.time    + ' <small>Delivery</small>';
if (priceEl)   priceEl.innerHTML    = '₹' + data.price + ' <small>for two</small>';

// -----------------------------------------------
// FOOD GRID
// -----------------------------------------------
const foodGrid = document.getElementById("rd-food-grid");
if (foodGrid && data.menu) {
    foodGrid.innerHTML = data.menu.map(item => `
        <div class="rd-food-card" data-type="${item.type}">
            <div class="rd-food-img">
                <img src="${item.img}" alt="${item.name}" loading="lazy">
                <span class="food-type-dot ${item.type === 'veg' ? 'veg-dot' : 'nonveg-dot'}"></span>
            </div>
            <div class="rd-food-body">
                <h3>${item.name}</h3>
                <p class="food-desc">${item.desc}</p>
                <div class="rd-food-footer">
                    <span class="food-price">₹${item.price}</span>
                    <button class="add-cart-btn" onclick="addToCart('${item.name.replace(/'/g,"\\'")}',${item.price},'${item.img}')">
                        <i class="fa-solid fa-plus"></i> Add
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

// -----------------------------------------------
// RESTAURANT INFO GRID
// -----------------------------------------------
const infoGrid = document.getElementById("rd-info-grid");
if (infoGrid) {
    infoGrid.innerHTML = `
        <div class="rd-info-card"><i class="fa-solid fa-location-dot"></i><div><strong>Address</strong><p>${data.address}</p></div></div>
        <div class="rd-info-card"><i class="fa-regular fa-clock"></i><div><strong>Hours</strong><p>${data.hours}</p></div></div>
        <div class="rd-info-card"><i class="fa-solid fa-phone"></i><div><strong>Phone</strong><p>${data.phone}</p></div></div>
        <div class="rd-info-card"><i class="fa-solid fa-envelope"></i><div><strong>Email</strong><p>${data.email}</p></div></div>
        <div class="rd-info-card"><i class="fa-solid fa-motorcycle"></i><div><strong>Delivery</strong><p>${data.delivery}</p></div></div>
        <div class="rd-info-card"><i class="fa-solid fa-percent"></i><div><strong>Offer</strong><p>${data.offer}</p></div></div>
    `;
}

// -----------------------------------------------
// REVIEWS
// -----------------------------------------------
const reviewsGrid = document.getElementById("rd-reviews-grid");
if (reviewsGrid && data.reviews) {
    const avatarColors = ["#f4a261","#e76f51","#6abf69","#9b59b6","#3498db","#e67e22"];
    reviewsGrid.innerHTML = data.reviews.map((r, i) => {
        const stars = Array.from({length:5}, (_,s) =>
            `<i class="fa-${s < r.stars ? 'solid' : 'regular'} fa-star"></i>`
        ).join("");
        const color = avatarColors[i % avatarColors.length];
        return `
        <div class="rd-review-card">
            <div class="reviewer-top">
                <div class="reviewer-avatar" style="background:${color};">${r.name.charAt(0)}</div>
                <div>
                    <strong>${r.name}</strong>
                    <div class="stars">${stars}</div>
                </div>
                <span class="review-date">${r.date}</span>
            </div>
            <p>${r.text}</p>
        </div>`;
    }).join("");
}

// -----------------------------------------------
// RELATED RESTAURANTS (3 random, not current)
// -----------------------------------------------
const relatedGrid = document.getElementById("rd-related-grid");
if (relatedGrid) {
    const others = Object.entries(RESTAURANTS)
        .filter(([k]) => k !== slug)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

    relatedGrid.innerHTML = others.map(([k, r]) => `
        <div class="restaurant-card ${r.type === 'veg' ? 'veg' : r.type === 'non-veg' ? 'non-veg' : 'multi'}"
             onclick="window.location.href='restaurant-details.html?restaurant=${k}'" style="cursor:pointer;">
            <div class="card-img-wrap">
                <img src="${r.cover}" alt="${r.name}" loading="lazy">
                <span class="badge ${r.type === 'veg' ? 'veg-badge' : r.type === 'non-veg' ? 'nonveg-badge' : 'multi-badge'}">${r.badgeLabel}</span>
                <button class="fav-btn" title="Favourite" onclick="event.stopPropagation();this.classList.toggle('active');this.querySelector('i').classList.toggle('fa-regular');this.querySelector('i').classList.toggle('fa-solid');"><i class="fa-regular fa-heart"></i></button>
            </div>
            <div class="card-body">
                <h3>${r.name}</h3>
                <p class="cuisine">${r.tagline}</p>
                <div class="card-meta">
                    <span class="rating"><i class="fa-solid fa-star"></i> ${r.rating}</span>
                    <span class="time"><i class="fa-regular fa-clock"></i> ${r.time}</span>
                    <span class="price">₹${r.price} for two</span>
                </div>
                <a href="menu.html?restaurant=${k}" class="btn view-menu-btn" onclick="event.stopPropagation()">View Menu</a>
            </div>
        </div>
    `).join("");
}

// -----------------------------------------------
// MENU TABS (Veg / Non-Veg / All)
// -----------------------------------------------
document.querySelectorAll(".menu-tab").forEach(tab => {
    tab.addEventListener("click", function () {
        document.querySelectorAll(".menu-tab").forEach(t => t.classList.remove("active"));
        this.classList.add("active");
        const filter = this.dataset.tab;
        document.querySelectorAll(".rd-food-card").forEach(card => {
            const type = card.dataset.type;
            card.classList.toggle("hidden",
                filter !== "all" && type !== filter
            );
        });
    });
});

// -----------------------------------------------
// HERO FAVOURITE BUTTON
// -----------------------------------------------
const favHeroBtn = document.getElementById("favHeroBtn");
if (favHeroBtn) {
    favHeroBtn.addEventListener("click", function () {
        this.classList.toggle("active");
        const icon = this.querySelector("i");
        if (this.classList.contains("active")) {
            icon.classList.replace("fa-regular","fa-solid");
            this.innerHTML = '<i class="fa-solid fa-heart"></i> Favourited';
        } else {
            this.innerHTML = '<i class="fa-regular fa-heart"></i> Favourite';
        }
    });
}

// -----------------------------------------------
// CART BADGE on load
// -----------------------------------------------
(function () {
    const badge = document.getElementById("cart-count");
    if (!badge) return;
    const cart  = JSON.parse(localStorage.getItem("quickbite_cart")) || [];
    badge.textContent = cart.reduce((s, i) => s + (i.qty||1), 0);
})();

})(); // end IIFE
