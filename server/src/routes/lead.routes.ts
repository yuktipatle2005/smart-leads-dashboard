import express from "express";

import {

  createLead,

  getLeads,

  updateLead,

  deleteLead,

  getSingleLead

} from
"../controllers/lead.controller";


import {
  protect
} from
"../middleware/auth.middleware";


import {
  adminOnly
} from
"../middleware/role.middleware";


const router =
express.Router();


router.post(
  "/",
  protect,
  createLead
);


router.get(
  "/",
  protect,
  getLeads
);


router.get(
  "/:id",
  protect,
  getSingleLead
);


router.put(
  "/:id",
  protect,
  updateLead
);


router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteLead
);


export default router;