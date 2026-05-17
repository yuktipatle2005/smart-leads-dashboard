import { Response } from "express";

import Lead from "../models/lead.model";

import {
  AuthRequest
} from "../middleware/auth.middleware";



export const createLead =
async (
  req: AuthRequest,
  res: Response
): Promise<void> => {

  try {

    const lead =
      await Lead.create({

        ...req.body,

        createdBy:
        req.user?.id
      });

    res.status(201)
      .json(lead);

  } catch (error) {

    console.log(error);

    res.status(500)
      .json({
        message:
        "Server Error"
      });
  }
};




export const getLeads =
async (
  req: AuthRequest,
  res: Response
): Promise<void> => {

  try {

    const {

      status,

      source,

      search,

      sort = "latest",

      page = "1"

    } = req.query;



    const query:
    Record<
      string,
      unknown
    > = {};



    if (status) {

      query.status =
      status;
    }



    if (source) {

      query.source =
      source;
    }



    if (search) {

      query.$or = [

        {
          name: {

            $regex:
            search,

            $options:
            "i"
          }
        },

        {
          email: {

            $regex:
            search,

            $options:
            "i"
          }
        }
      ];
    }



    const pageNum =
    Number(page);

    const limit = 10;

    const skip =
    (pageNum - 1)
    * limit;



    const leads =
      await Lead.find(
        query
      )

      .sort({

        createdAt:

        sort ===
        "latest"

        ? -1

        : 1
      })

      .skip(skip)

      .limit(limit);



    const total =
      await Lead.countDocuments(
        query
      );



    res.json({

      data:
      leads,

      pagination: {

        page:
        pageNum,

        totalPages:

        Math.ceil(
          total / limit
        ),

        totalRecords:
        total
      }
    });

  } catch (error) {

    console.log(error);

    res.status(500)
      .json({
        message:
        "Server Error"
      });
  }
};




export const getSingleLead =
async (
  req: AuthRequest,
  res: Response
): Promise<void> => {

  try {

    const lead =
      await Lead.findById(
        req.params.id
      );

    res.json(lead);

  } catch (error) {

    console.log(error);

    res.status(500)
      .json({
        message:
        "Server Error"
      });
  }
};




export const updateLead =
async (
  req: AuthRequest,
  res: Response
): Promise<void> => {

  try {

    const lead =
      await Lead.findByIdAndUpdate(

        req.params.id,

        req.body,

        {
          new: true
        }
      );

    res.json(lead);

  } catch (error) {

    console.log(error);

    res.status(500)
      .json({
        message:
        "Server Error"
      });
  }
};




export const deleteLead =
async (
  req: AuthRequest,
  res: Response
): Promise<void> => {

  try {

    await Lead.findByIdAndDelete(
      req.params.id
    );

    res.json({

      message:
      "Lead deleted"
    });

  } catch (error) {

    console.log(error);

    res.status(500)
      .json({
        message:
        "Server Error"
      });
  }
};