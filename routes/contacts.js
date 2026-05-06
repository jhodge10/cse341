const express = require("express");
const router = express.Router();
const mongodb = require('../db/connect');
const { ObjectId } = require('mongodb');

// Get routes
const {
  getAllContacts,
  getSingleContact
} = require("../controllers/contacts");
router.get("/", getAllContacts);
router.get("/:id", getSingleContact);

// POST
router.post('/', async (req, res) => {
  try {
    const contact = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      favoriteColor: req.body.favoriteColor,
      birthday: req.body.birthday
    };

    const result = await mongodb.getDb().collection('contacts').insertOne(contact);

    res.status(201).json({ id: result.insertedId });

  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
});

//PUT
router.put('/:id', async (req, res) => {
  try {
    const contactId = new ObjectId(req.params.id);

    const updatedContact = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      favoriteColor: req.body.favoriteColor,
      birthday: req.body.birthday
    };

    await mongodb.getDb().collection('contacts').replaceOne(
      { _id: contactId },
      updatedContact
    );

    res.status(204).send();
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const contactId = new ObjectId(req.params.id);

    await mongodb.getDb().collection('contacts').deleteOne({ _id: contactId });

    res.status(200).send();
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router; 