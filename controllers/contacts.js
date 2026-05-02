const connectDB = require("../db/connect");
const { ObjectId } = require("mongodb");

// GET all contacts
const getAllContacts = async (req, res) => {
  try {
    const db = await connectDB();
    const result = await db.collection("contacts").find();
    const contacts = await result.toArray();
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET single contact by ID
const getSingleContact = async (req, res) => {
  try {
    const db = await connectDB();
    const id = new ObjectId(req.params.id);

    const contact = await db
      .collection("contacts") 
      .findOne({ _id: id });

    res.json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAllContacts,
  getSingleContact
};