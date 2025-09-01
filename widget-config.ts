import { ExtensionStorage } from "@bacons/apple-targets";
const widgetStorage = new ExtensionStorage("group.com.facupascale.mywidget");

export const configureWidgetImages = () => {
  const mockImageURLs = {
    image_9am: "https://picsum.photos/200/200?random=1",
    image_12pm: "https://picsum.photos/200/200?random=2",
    image_4pm: "https://picsum.photos/200/200?random=3",
    image_2pm: "https://picsum.photos/200/200?random=4",
  };

  widgetStorage.set("image_9am", mockImageURLs.image_9am);
  widgetStorage.set("image_12pm", mockImageURLs.image_12pm);
  widgetStorage.set("image_4pm", mockImageURLs.image_4pm);
  widgetStorage.set("image_2pm", mockImageURLs.image_2pm);
};

// Function to update images from your API and to use this function you need to call it in the main app instead of the configureWidgetImages function
export const updateWidgetImagesFromAPI = async () => {
  try {
    const apiResponse = await fetch("https://tu-api.com/widget-images");
    const imageData = await apiResponse.json();

    widgetStorage.set("image_9am", imageData.morningImage);
    widgetStorage.set("image_12pm", imageData.afternoonImage);
    widgetStorage.set("image_4pm", imageData.eveningImage);
    widgetStorage.set("image_2pm", imageData.nightImage);

    ExtensionStorage.reloadWidget();
  } catch (error) {
    console.error("Error updating images from API:", error);
  }
};

export const clearWidgetImages = () => {
  widgetStorage.remove("image_9am");
  widgetStorage.remove("image_12pm");
  widgetStorage.remove("image_4pm");
  widgetStorage.remove("image_2pm");
};
