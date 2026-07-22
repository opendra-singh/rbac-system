import mongoose from "mongoose";

const Schema = mongoose.Schema;
const ObjectID = mongoose.Schema.Types.ObjectId;

const EventsSchema = Schema({
    eventname:{type:String, required:true},
    eventvenue:{type:String, required:true},
    organisedby:{type:ObjectID, required:true, ref:"User"},
    eventdate:{type:Date, required:true},
    eventtime:{type:String, required:true},
    gateclosingtime:{type:String, required:true},
    whocanattend:{type:String, required:true},
    restrictionsfor:{type:String, required:true},
    comments:{type:String, required:true}
})

export const EventsModel = mongoose.model("Event", EventsSchema);