# GLORA
Online skincare store: browse products, see details, place orders, and manage the catalogue.

## Team
| Name | Student ID | Main contribution |
|---|---|---|
| عفاف بدر عبد العليم بدر الفتيانى | 23011111 | Product model, data and seed script; Product details page |
| ملك محمود محمد على سيد احمد | 2401249190 | FAQ and Testimonials sections; API helper and landing page cards |
| شهد علي علي عبد الرازق جابر | 2401245867 | Login/Register page; Products listing page |
| شيماء محمد درار احمد | 22012155 | Featured, Newsletter and Footer sections; Manage page |
| هنا سامي عبد النبي راغب | 2401243594 | About, Gallery and Services sections; Server setup and README |
| ملك احمد عبد الرازق | 2401242560 | Products listing and product data (Phase 1); Product details page (Phase 2) |
| يارا علي حسن عبد الغني | 2401245113 | Cart page; Order model, order routes and checkout |
| رويدا محمد أحمد بدران | 2401247906 | Project foundation, Navbar and Hero; Product API routes |

## Tech stack
HTML, CSS, JavaScript / Node.js, Express, MongoDB (Mongoose)

## How to run
Install Node.js and MongoDB, copy `backend/.env.example` to `backend/.env` (`PORT`, `MONGO_URI`), then:

    cd backend
    npm install
    npm run seed
    npm run dev

Open http://localhost:5000

## API routes
| Method | Route | Does |
|---|---|---|
| GET | /api/products | All products (`category`, `search`, `featured`, `sort`) |
| GET | /api/products/:id | One product |
| POST | /api/products | Add |
| PUT | /api/products/:id | Edit |
| DELETE | /api/products/:id | Delete |
| GET | /api/orders | All orders |
| POST | /api/orders | Create order |
| GET | /api/content | Landing page features, FAQ and testimonials (`type`) |

## Screenshots

### Home (light and dark)
<img src="screenshots/home-light.png" width="420" alt="home light"> <img src="screenshots/home-dark.png" width="420" alt="home dark">

### Products (light and dark)
<img src="screenshots/products-light.png" width="260" alt="products light"> <img src="screenshots/products-dark.png" width="260" alt="products dark">

### Product details (light and dark)
<img src="screenshots/details-light.png" width="260" alt="details light"> <img src="screenshots/details-dark.png" width="260" alt="details dark">

### Manage (light and dark)
<img src="screenshots/manage-light.png" width="260" alt="manage light"> <img src="screenshots/manage-dark.png" width="260" alt="manage dark">

### Checkout (light and dark)
<img src="screenshots/checkout-light.png" width="260" alt="checkout light"> <img src="screenshots/checkout-dark.png" width="260" alt="checkout dark">
