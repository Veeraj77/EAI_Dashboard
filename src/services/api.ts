import axios from "axios";

/*
ThingSpeak Configuration
*/

const CHANNEL_ID = "3356157";
const READ_API_KEY = "0YJHIEH2JQAPQMMW";

const API_URL = `https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds.json`;

/*
Fetch data from ThingSpeak
*/

export const fetchThingSpeakData = async () => {
  try {
    const response = await axios.get(API_URL, {
      params: {
        api_key: READ_API_KEY,
        results: 20,
      },
    });

    const feeds = response.data.feeds;

    /*
    Filter + Convert data (FIX: remove null spikes)
    */

    const formattedData = feeds
      .filter((item: any) => item.field2 !== null) // ✅ remove bad moving avg values
      .map((item: any) => ({
        time: item.created_at,

        rawCurrent: Number(item.field1),
        movingAverage: Number(item.field2),
        difference: Number(item.field3),
        status: Number(item.field4),
      }));

    return formattedData;

  } catch (error) {
    console.error("Error fetching ThingSpeak data:", error);
    return [];
  }
};