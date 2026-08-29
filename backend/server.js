const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors());

const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://localhost:27017/teamflow';

const orgSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Organization = mongoose.model('Organization', orgSchema);

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  organizationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    default: null
  },
  role: {
    type: String,
    enum: ['superadmin', 'admin', 'member'],
    default: 'member'
  }
});

const User = mongoose.model('User', userSchema);

async function seedSuperAdmin() {
  try {
    const adminEmail = process.env.SUPERADMIN_EMAIL;
    const adminPassword = process.env.SUPERADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      console.log('⚠️ Superadmin credentials missing in .env file!');
      return;
    }

    const existingAdmin = await User.findOne({
      email: adminEmail
    });

    if (!existingAdmin) {
      const superAdmin = new User({
        name: 'Super Admin',
        email: adminEmail,
        password: adminPassword,
        role: 'superadmin',
        organizationId: null
      });

      await superAdmin.save();

      console.log(
        `👑 Superadmin bootstrapped successfully with email: ${adminEmail}`
      );
    } else {
      console.log('👑 Superadmin already exists in database.');
    }
  } catch (error) {
    console.error('❌ Failed to seed Superadmin:', error);
  }
}

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('🍃 MongoDB Connected Successfully!');
    await seedSuperAdmin();
  })
  .catch((err) => {
    console.log('❌ DB Connection Error:', err);
  });

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email,
      password
    });

    if (!user) {
      return res.status(400).json({
        message: 'Invalid credentials!'
      });
    }

    res.status(200).json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      organizationId: user.organizationId
    });
  } catch (error) {
    console.error('Login Error:', error);

    res.status(500).json({
      message: 'Server Error'
    });
  }
});

app.post('/api/superadmin/create-tenant', async (req, res) => {
  try {
    const {
      companyName,
      adminName,
      adminEmail,
      adminPassword
    } = req.body;

    const newOrg = new Organization({
      name: companyName
    });

    const savedOrg = await newOrg.save();

    const companyAdmin = new User({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      organizationId: savedOrg._id,
      role: 'admin'
    });

    await companyAdmin.save();

    res.status(201).json({
      message: `Company '${companyName}' onboarded. Admin created successfully!`
    });
  } catch (error) {
    console.error('Create Tenant Error:', error);

    res.status(500).json({
      message: 'Failed to create company/admin'
    });
  }
});

app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({
      email
    });

    if (userExists) {
      return res.status(400).json({
        message: 'Email already registered!'
      });
    }

    const newUser = new User({
      name,
      email,
      password
    });

    await newUser.save();

    res.status(201).json({
      message: 'User registered successfully!'
    });
  } catch (error) {
    console.error('Register Error:', error);

    res.status(500).json({
      message: 'Server Error'
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});