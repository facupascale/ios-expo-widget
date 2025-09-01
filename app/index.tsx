import { ExtensionStorage } from "@bacons/apple-targets";
import { useEffect, useState } from "react";
import { Button, ScrollView, Text, View } from "react-native";
import { configureWidgetImages } from "../widget-config";

const widgetStorage = new ExtensionStorage("group.com.facupascale.mywidget");

export default function Index() {
  const [currentImage, setCurrentImage] = useState("9am");

  useEffect(() => {
    configureWidgetImages();
  }, []);

  const handleImageChange = (imageTime: string) => {
    setCurrentImage(imageTime);
    widgetStorage.set("forced_image", imageTime);
    ExtensionStorage.reloadWidget();
  };

  return (
    <ScrollView
      style={{
        flex: 1,
        padding: 20,
      }}
      contentContainerStyle={{
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100%",
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>
        Widget Configuration
      </Text>

      <View style={{ marginTop: 30, width: "100%" }}>
        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
            marginBottom: 15,
            textAlign: "center",
          }}
        >
          Change Widget Image
        </Text>
        <Text
          style={{
            fontSize: 14,
            marginBottom: 20,
            textAlign: "center",
            color: "#666",
          }}
        >
          Current image: {currentImage}
        </Text>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <Button
            title="9 AM"
            onPress={() => handleImageChange("9am")}
            color={currentImage === "9am" ? "#4CAF50" : "#2196F3"}
          />
          <Button
            title="12 PM"
            onPress={() => handleImageChange("12pm")}
            color={currentImage === "12pm" ? "#4CAF50" : "#2196F3"}
          />
          <Button
            title="4 PM"
            onPress={() => handleImageChange("4pm")}
            color={currentImage === "4pm" ? "#4CAF50" : "#2196F3"}
          />
          <Button
            title="2 PM"
            onPress={() => handleImageChange("2pm")}
            color={currentImage === "2pm" ? "#4CAF50" : "#2196F3"}
          />
        </View>

        <View style={{ marginTop: 20 }}>
          <Button
            title="Use Automatic Time"
            onPress={() => {
              setCurrentImage("auto");
              widgetStorage.remove("forced_image");
              ExtensionStorage.reloadWidget();
            }}
            color="#FF9800"
          />

          <View style={{ marginTop: 10 }}>
            <Button
              title="🔧 Force Configuration"
              onPress={() => {
                configureWidgetImages();
                ExtensionStorage.reloadWidget();
              }}
              color="#9C27B0"
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
