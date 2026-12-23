# Put Coach Ahmed's book online with Firebase

Firebase (by Google) is the online database. The free plan ("Spark") is more than enough for one coach and needs no credit card.
It takes about 10 minutes. You need a Google account.

## 1. Create the project

1. Open <https://console.firebase.google.com> and sign in with your Google account.
2. Click **Create a project** (or **Add project**). Name it `coach-book`.
3. Google Analytics is not needed: turn it off. Click **Create project**, then **Continue**.

## 2. Turn on sign-in and create the coach's login

1. In the left menu: **Build → Authentication → Get started**.
2. Tab **Sign-in method** → **Email/Password** → turn on the first switch → **Save**.
3. Tab **Users** → **Add user** → type the coach's login email and a password → **Add user**.
   The email is already written in `index.html` (`email:` in the `FIREBASE` block), so the coach only types the password.
4. Tab **Settings → User actions** → untick **Enable create (sign-up)** → **Save**. Nobody can make new accounts.

If the coach forgets the password: in **Users**, click the ⋮ menu next to his login and reset it, or delete the user and add it again with the same email and a new password. His data is kept, because it is saved under his email.

## 3. Create the database

1. Left menu: **Build → Firestore Database → Create database**.
2. Location: pick one close to the coach (for Lebanon, a Europe location such as `eur3` or `europe-west1`). It cannot be changed later.
3. Choose **Start in production mode** → **Create**.
4. Open the **Rules** tab, delete everything there, paste the content of [`firestore.rules`](firestore.rules), and click **Publish**.
   These rules let only the coach's login read or write, and nobody else.

If Firebase says the rules are wrong:
- Check that you are in **Firestore Database → Rules**. **Realtime Database** and **Storage** have their own Rules tabs, and Realtime Database expects a completely different format (it starts with `{`).
- Paste only the rules, starting with `rules_version = '2';` and ending with the last `}`. Nothing from this guide, no ``` marks.
- Delete what was there before; don't paste below the old rules.

## 4. Connect the app

1. Click the gear icon next to **Project Overview** → **Project settings**.
2. Under **Your apps**, click the web icon **`</>`**. App nickname: `Coach book`. Leave "Firebase Hosting" unticked. Click **Register app**.
3. Firebase shows a block of code with `const firebaseConfig = { apiKey: ..., authDomain: ..., projectId: ..., ... }`.
4. Copy those values into the `FIREBASE` block near the top of the script in `index.html` (search for `const FIREBASE=`), or send them to Claude to do it.
   These values are not secret. They only say which project to talk to; the rules from step 3 protect the data.

## 5. Open the app

Once the app is online (GitHub Pages: <https://cha722.github.io/coach-book/>), the coach opens it and types his password. That's all: he stays signed in on that phone.

- If he already used the app on this phone, it offers to **move his clients online** after he signs in.
- On another phone or computer he types the same password.
- Without internet in the gym, the app opens, keeps working and sends the changes when the connection is back.
- Use a strong password (at least 10 characters, not a birthday): it is the only key to his data.
