const express = require('express');
const router = express.Router();

const CreateFileController = require('../app/Controllers/CreateFileController');
const DeleteFileController = require('../app/Controllers/DeleteFileController');

router.post('/files', (req, res) => {
  return CreateFileController.handle(req, res);
});

router.delete('/files/:name', (req, res) => {
  return DeleteFileController.handle(req, res);
});

module.exports = router;