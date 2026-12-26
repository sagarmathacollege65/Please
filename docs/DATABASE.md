# Saffron & Hearth — Database Documentation

This app uses **Firebase Cloud Firestore** (document database, project **`resort-550dd`**) as its cloud database, paired with a local Express snapshot (`data/store.json`) and browser `localStorage` fallback so the storefront stays fast and usable even on static hosting like GitHub Pages.

Related files:
- Machine-readable schema: [`../firebase-blueprint.json`](../firebase-blueprint.json)
- Security rules: [`../firestore.rules`](../firestore.rules)
- Security invariants & attack matrix: [`../security_spec.md`](../security_spec.md)
- Client payload validators: [`../src/utils/firestoreSchema.ts`](../src/utils/firestoreSchema.ts)
- Client Firestore service: [`../src/services/firestoreSync.ts`](../src/services/firestoreSync.ts)
- Firebase initialization & Auth helpers: [`../src/firebase.ts`](../src/firebase.ts)

---

## 1. Architecture Overview

```text
Browser (React + Vite)
  ├── localStorage (instant offline cache & UI preferences)
  ├── Express API (/api/store/*, /api/admin/*, /api/auth/*)
  │     └── /data/store.json (atomic local disk snapshot, gitignored)
  └── Firebase SDK (project: resort-550dd)
        ├── Firebase Auth (Google Sign-In + Email/Password + Verification)
        └── Cloud Firestore (10 validated document collections)
```

> **Note:** Client helpers gracefully ignore `permission-denied` responses so the storefront renders without crashing while Firestore rules are still being published in the Firebase Console.

---

## 2. Firestore Collections Reference

Every document ID must match `^[a-zA-Z0-9_-]{1,128}$`. All writes require an authenticated user with `email_verified == true`, and all timestamps (`createdAt`, `updatedAt`) must use `serverTimestamp()`.

| Collection | Path | Public Read | Create | Update | Delete |
| --- | --- | --- | --- | --- | --- |
| Admins | `/admins/{uid}` | Owner `get` only | Console only | Console only | Console only |
| Users | `/users/{userId}` | Owner / Admin | Owner (verified) | Owner / Admin (limited fields) | Admin |
| Menu Items | `/menu_items/{itemId}` | Yes (`get` + `list`) | Admin | Admin | Admin |
| Orders | `/orders/{orderId}` | Owner / Admin | Owner (status=`new`) | Admin, or owner cancels non-terminal | Admin |
| Reservations | `/reservations/{bookingId}` | Owner / Admin | Owner (status=`request_sent`) | Admin, or owner declines non-terminal | Admin |
| Catering Inquiries | `/catering_inquiries/{inquiryId}` | Owner / Admin | Owner (status=`pending`) | Admin, or owner declines non-terminal | Admin |
| Promo Codes | `/promo_codes/{code}` | Yes (`get` + `list`) | Admin | Admin | Admin |
| Store Settings | `/store_settings/main` | `get` only | Admin | Admin | Never |
| Guest Reviews | `/guest_reviews/{reviewId}` | Yes (`get` + `list`) | Verified user | Never | Author / Admin |
| Dish Comments | `/dish_comments/{commentId}` | Yes (`get` + `list`) | Verified user (valid `dishId`) | Never | Author / Admin |

### `/admins/{uid}`
Console-managed lookup documents granting admin access in addition to the verified bootstrap email (`coordinator.sagarmatha@gmail.com`). Never writable from client apps.

### `/users/{userId}`
Private customer profile (`userId == request.auth.uid`).
- **Required:** `uid`, `displayName` (1–80), `email` (3–160), `role` (`"customer"` locked), `createdAt`, `updatedAt`
- **Optional:** `homeLocation` (≤240)
- **Example:**
```json
{
  "uid": "abc123UID",
  "displayName": "Maya Lindholm",
  "email": "maya@gmail.com",
  "homeLocation": "Lazimpat Ward 2, Kathmandu",
  "role": "customer",
  "createdAt": "serverTimestamp()",
  "updatedAt": "serverTimestamp()"
}
```

### `/menu_items/{itemId}`
Public restaurant catalog.
- **Required:** `id`, `name` (2–100), `category` (`Nepali Specials` | `Starters` | `Main Course` | `Wood-Fired Pizza` | `Desserts & Drinks`), `dietaryTag` (`Veg` | `Spicy` | `Chef's Special`), `description` (≤500), `price` (0–200000), `available` (boolean), `createdAt`, `updatedAt`
- **Optional:** `prepTime`, `calories`, `chefNote`, `image`, `imageAlt`, `ingredients` (string[], ≤25), `timerMinutes` (1–120)

### `/orders/{orderId}`
Customer food orders.
- **Required:** `orderId`, `ownerUid`, `fulfillmentType` (`delivery` | `table` | `room`), `fulfillmentLabel` (≤160), `paymentMethod` (`esewa` | `khalti` | `fonepay` | `card` | `cash`), `orderStatus` (`new` | `accepted` | `preparing` | `ready` | `completed` | `cancelled`), `totalNpr` (0–2000000), `itemCount` (1–200), `itemsSummary` (string[], ≤40), `createdAt`, `updatedAt`
- **Optional:** `promoCode` (≤32), `specialNote` (≤300)
- **Terminal states (locked for non-admins):** `completed`, `cancelled`

### `/reservations/{bookingId}`
Table reservations with 2-hour no-show auto-release support.
- **Required:** `bookingId`, `ownerUid`, `dateKey` (`YYYY-MM-DD`), `dateLabel`, `timeSlot`, `tableIds` (string[], 1–8), `partySize` (1–40), `guestName`, `bookingFee` (0–500000), `requestStatus` (`request_sent` | `accepted` | `declined` | `seated` | `completed` | `no_show_released`), `createdAt`, `updatedAt`
- **Optional:** `bookedForMs`, `autoReleaseAtMs`, `specialNote`, `adminNote`
- **Terminal states (locked for non-admins):** `declined`, `completed`, `no_show_released`

### `/catering_inquiries/{inquiryId}`
Multi-day catering requests.
- **Required:** `inquiryId`, `ownerUid`, `eventType` (`Corporate / Office Lunch` | `Wedding & Reception` | `Birthday / Family Party` | `Private Chef Hearth Night`), `guestCount` (1–2000), `days` (1–7), `packageName`, `eventDate`, `venue`, `contactName`, `totalNpr`, `status` (`pending` | `quote_sent` | `approved` | `declined` | `completed`), `createdAt`, `updatedAt`
- **Optional:** `adminNote`
- **Terminal states (locked for non-admins):** `declined`, `completed`

### `/promo_codes/{code}`
Document ID must match uppercase regex `^[A-Z0-9_-]{2,32}$`.
- **Required:** `code`, `title` (≤80), `description` (≤240), `percentOff` (1–90), `minSubtotalNpr` (0–500000), `maxDiscountNpr` (0–100000), `active` (boolean), `createdAt`, `updatedAt`

### `/store_settings/main`
Single public storefront configuration document.
- **Required:** `kitchenStatus` (`open` | `busy` | `closed`), `announcementBanner` (≤240), `showAnnouncement`, `standardDeliveryFee` (0–5000), `freeDeliveryThreshold` (0–50000), `baseDishTimerMinutes` (1–60), `snowDefaultEnabled`, `santaSoundDefaultEnabled`, `updatedAt`
- **Optional:** `giftDropTrigger`

### `/guest_reviews/{reviewId}`
- **Required:** `id`, `authorUid`, `name` (≤80), `rating` (1–5), `comment` (3–600), `createdAt`
- **Optional:** `visitType` (≤60)

### `/dish_comments/{commentId}`
- **Required:** `id`, `dishId` (must exist in `/menu_items`), `authorUid`, `author` (≤80), `rating` (1–5), `comment` (3–500), `createdAt`

---

## 3. Setup Guide (`resort-550dd`)

1. Open [Firebase Console](https://console.firebase.google.com/) and select **`resort-550dd`**.
2. **Create Firestore Database:** *Build → Firestore Database → Create database* (default database ID `(default)`, production mode).
3. **Publish Security Rules:** Open *Firestore Database → Rules*, paste the contents of [`../firestore.rules`](../firestore.rules), and click **Publish**.
4. **Enable Authentication:** *Build → Authentication → Sign-in method*:
   - Enable **Google**
   - Enable **Email/Password**
5. **Add Authorized Domains:** *Authentication → Settings → Authorized domains* → add your local/AI Studio preview URL and GitHub Pages domain (e.g., `sagarmathacollege65.github.io`).
6. *(Optional)* **Grant extra admins:** Create an empty document at `/admins/{firebaseUid}` in Firestore Console for any additional staff accounts.
7. *(Optional)* **Gmail Sign-In Alert Emails:** Set `GMAIL_USER` and `GMAIL_APP_PASSWORD` (16-character Google App Password) as server environment secrets (see [`.env.example`](../.env.example)).

---

## 4. Common Client Helpers & Queries

All client helpers live in `src/services/firestoreSync.ts` and validate payloads via `src/utils/firestoreSchema.ts`.

```ts
import {
  loadPublicCatalogFromFirestore,
  loadUserRecordsFromFirestore,
  saveOrderToFirestore,
  saveGuestReviewToFirestore,
  saveDishCommentToFirestore,
  loadGuestReviewsFromFirestore,
  loadDishCommentsFromFirestore,
} from './services/firestoreSync';

// Public storefront catalog (menu_items, promo_codes, store_settings/main)
const catalog = await loadPublicCatalogFromFirestore();

// Owner-isolated records (uses where('ownerUid', '==', uid) as required by rules)
const myRecords = await loadUserRecordsFromFirestore(firebaseUser.uid);

// Public reviews & dish comments
const reviews = await loadGuestReviewsFromFirestore();
const momoComments = await loadDishCommentsFromFirestore('steamed-jhol-momo');
```

> **Important:** Because `orders`, `reservations`, and `catering_inquiries` enforce owner/admin isolation, non-admin list queries **must** include `where('ownerUid', '==', user.uid)`. Blanket `getDocs(collection(db, 'orders'))` queries are denied by `firestore.rules`.

---

## 5. Verification Commands

Run schema & unit tests (including Dirty Dozen boundary checks):

```bash
npx tsx --test src/utils/*.test.ts
```

Type-check and build:

```bash
npm run lint
npm run build
```

Validate `firestore.rules` with ESLint:

```bash
npx eslint firestore.rules
```
