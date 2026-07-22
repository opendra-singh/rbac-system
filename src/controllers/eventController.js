import { EventsModel } from "../models/Events.js";

export const addEvent =  async (req, res) => {

  const data = req.body;
  const ifEvntAdd = await EventsModel.create({
    eventname : data.eventname,
    eventvenue : data.eventvenue,
    organisedby : data.organisedby,
    eventdate : data.eventdate,
    eventtime : data.eventtime,
    gateclosingtime : data.gateclosingtime,
    whocanattend : data.whocanattend,
    restrictionsfor : data.restrictionsfor,
    comments : data.comments
  })
  res.status(200).json({"message":"Event Added"})
}