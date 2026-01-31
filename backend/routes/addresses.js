const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  createAddress,
  getAddresses,
  getAddress,
  updateAddress,
  deleteAddress,
} = require('../controllers/addressController');

router.use(protect);

router.post('/', createAddress);
router.get('/', getAddresses);
router.get('/:id', getAddress);
router.put('/:id', updateAddress);
router.delete('/:id', deleteAddress);

module.exports = router;
