// One-off migration: replaces plain-text passwords with bcrypt hashes.
// Safe to re-run; accounts that are already hashed are skipped.
//   node scripts/hash-passwords.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const BCRYPT_PATTERN = /^\$2[aby]\$\d{2}\$.{53}$/;

(async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/teamflow');
  const users = mongoose.connection.db.collection('users');

  let migrated = 0;
  let skipped = 0;

  for await (const user of users.find({}, { projection: { password: 1 } })) {
    if (typeof user.password !== 'string' || BCRYPT_PATTERN.test(user.password)) {
      skipped++;
      continue;
    }

    await users.updateOne({ _id: user._id }, { $set: { password: await bcrypt.hash(user.password, 10) } });
    migrated++;
  }

  console.log(`Hashed ${migrated} password(s), skipped ${skipped} already hashed.`);
  await mongoose.disconnect();
})().catch((error) => {
  console.error('Migration failed:', error);
  process.exit(1);
});
