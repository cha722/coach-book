# Coach Ahmed

A private workout book for a personal trainer. It runs in the browser, on a phone or a computer.

## What it does

- Keeps every client with phone, goal, start weight, goal weight, height and date of birth, with Call (phone or WhatsApp) and WhatsApp buttons (local numbers get +961)
- Logs each workout from a library of about 250 gym machines and exercises (Chest, Back, Shoulders, Arms, Legs, Glutes, Core, Cardio, Functional, Mobility), with sets, reps and kg; filter by muscle or by equipment
- Ready-made workout templates (Push, Pull, Legs, Full body, Glutes, Fat-loss circuit…) and your own saved templates
- Fills in last time's numbers and best weight when you add an exercise, and can repeat a whole workout in one tap
- A note per exercise (seat height, grip…) that comes back next time, and the full history of each exercise per client
- Live workout: tap a set number when it is done, the rest timer starts by itself and the screen stays on; +2.5 / −2.5 kg changes every remaining set in one tap; a summary with new records at the end
- Client notes (injuries) shown at the top of the client page and inside every workout
- Plans repeat on several days a week (Mon/Wed/Fri…), with a warning when another client has the same time
- One tap to WhatsApp: session reminder, workout summary, and a progress picture (with or without body weight). The coach's own workout notes are never included
- Charts for body weight and for each exercise, and 12 weeks of consistency
- The phone's back button goes back inside the app
- Opens in about a second, also with 150 clients on a slow phone: a quick copy is shown at once and the database catches up behind it (erased at sign out)
- Everything is saved in the database, also the settings and the workout being typed, so it can be continued on another phone. "Your data > Check the database" asks the server for every record and compares
- Optional before / after photos per client: asks if the client agreed, hidden until opened, side-by-side comparison, stored in the same private database, erased for good when deleted
- Deleting a client needs a button held for 1.5 seconds, and can be undone for 30 days
- After a bad connection, changes are sent within about 3 seconds of the internet coming back
- Sessions can be marked as missed; a month summary in the calendar
- Programs: each client's workouts (Push, Pull, Legs…) with weekdays, exercises, sets and reps. The workout of the day is ready on the client's page with the last numbers; the next program can be prepared in advance; each exercise shows better, same or less than last time
- Machines in kilos or pounds: each exercise has its own kg / lb switch, remembered for next time. Weights are always saved in kg (`u:'lb'` on the exercise only changes how it is shown)
- One arm or one leg at a time: any exercise can be written for each side (left and right), with a small moving figure. Bulgarian split squat, one-arm row and the like open that way by themselves
- Train 2 or 3 clients at the same time: one tab per client in the workout window, a rest countdown for each, and exercises added for one or for all
- Supersets and drop sets, in workouts, programs and templates
- Rest time per client (−15s / +15s), with a ringtone at the end that also plays when the phone is locked or another app is open, and a Stop button. With several clients, each has their own line. If the app is closed, the rest goes on when it is opened again (a closed web app cannot ring)
- Pause: open workouts wait in a bar and go on later, without saving or losing them. A saved workout can also be continued
- Prepare in advance: a program for one day, a week, a month or longer, with its sessions put in the calendar in one go
- Client did not come: the same session goes to another day in two taps
- Long lists of past sessions show 5 first, then View more
- "Same as…": choose between the client's last 4 workouts, each with its name (Legs, Upper, Push…), date, muscles, exercises and weights
- Planning asks for client, date and time, and optionally the workout to do (last workout, exercises, template or program day) with sets, reps and weight; on the day the planned numbers are there to check; logging offers "Same as…" and the client's usual exercises in one tap, or "Done, no details"
- Numbers brought over from an earlier workout must be confirmed exercise by exercise before the workout can be saved
- Planning a session and logging a workout are separate; logging for a client with a session planned that day completes that session instead of adding a second one
- Changing one session of a repeated plan can change all the following ones; warning when two clients are less than an hour apart
- Reminders for all of tomorrow's clients in one list; birthdays
- Weights and measurements can be corrected; restoring a backup can be undone
- The coach can change the password (Today, Account)
- Opens and works without internet after the first visit; changes are sent when the connection is back. Tap the label at the top right to see what is saved and what is still to send
- Every unsent change is kept twice on the phone until the server confirms it
- Deleted clients, workouts and weights can be brought back for 30 days (Today, Recently deleted)
- A workout being typed is kept if the phone locks or the page closes, and closing it asks before losing anything
- Celebrates new personal records, shows total kg lifted, and estimates the max for one rep
- Rest timer with sound and vibration inside every workout
- Weight before and now, progress ring, weight chart and BMI
- Body measurements: waist, chest, hips, arm, thigh and body fat, with change over time
- Shows how each exercise improved over time, for example Leg press 60 → 90 kg
- Share a progress report with the client (WhatsApp or any app)
- Today screen: sessions, planned sessions not marked done, clients not seen in 2 weeks, backup reminder
- When a new version is online, the app opens it by itself; in the middle of something it shows an Update now button instead
- The chosen day is a timetable: start and end time, a color for each client, the workout, and free time from 07:00 to 22:00 that can be tapped to plan
- Calendar with planned and done sessions, weekly repeats, and deleting a whole repeat series
- Tools: rest timer, max-for-one-rep calculator, barbell plate calculator, BMI

## Where the data is saved

- **Online with Firebase (recommended):** fill in the `FIREBASE` block at the top of the script in `index.html` (steps in [FIREBASE-SETUP.md](FIREBASE-SETUP.md)). The coach signs in with email and password, and everything is saved online in his private account: the same on every phone and computer, still working without internet in the gym. The top bar shows "Saved online". Each phone keeps a full copy and, when the app opens, downloads only what changed since last time, so daily use stays far inside the free Firebase plan (50,000 reads and 20,000 saves a day), even with hundreds of clients and years of workouts.
- **Online in Claude:** opened from its claude.ai link while signed in, the app uses Claude's private database instead.
- **On this device:** with no Firebase settings, everything is saved in the browser. The top bar shows "On this device". Use **Download backup** on the Today screen every week.

Data already saved on a phone is offered to be moved online at the first sign-in. A backup file can also be restored into the online account.

## Open it

Turn on GitHub Pages for this repository (Settings → Pages → Deploy from branch → main), then open the link GitHub gives you.

## Files

- `index.html`: the whole app
- `manifest.webmanifest`, `icon-*.png`: name and icon when the app is added to the home screen
- `sw.js`: keeps a copy of the app on the phone so it opens without internet. It must be a separate file (a browser rule). If the Firebase version changes in `index.html`, change it here too and raise `coach-v2`.
