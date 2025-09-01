# iOS Widget with Dynamic Images

A React Native Expo project that demonstrates how to create an iOS widget that displays different images based on the time of day, with the ability to manually control which image is shown from the main app.

## 🚀 Features

- **Dynamic Time-Based Images**: Widget automatically shows different images based on the current time
- **Manual Control**: Change widget images from the main app using buttons
- **Real-time Updates**: Widget updates immediately when you change images
- **Full-Screen Images**: Images occupy the entire widget space
- **API Ready**: Prepared for integration with external APIs

## 📱 How It Works

### Time-Based Image Selection

The widget automatically selects images based on the current time:

- **6:00 AM - 11:59 AM**: `image_9am`
- **12:00 PM - 3:59 PM**: `image_12pm`
- **4:00 PM - 7:59 PM**: `image_4pm`
- **8:00 PM - 5:59 AM**: `image_2pm`

### Manual Control

You can override the automatic time-based selection by using the buttons in the main app:

- **9 AM Button**: Force widget to show morning image
- **12 PM Button**: Force widget to show noon image
- **4 PM Button**: Force widget to show afternoon image
- **2 PM Button**: Force widget to show evening image
- **Use Automatic Time**: Return to time-based selection

## 🛠️ Technical Architecture

### Data Flow

1. **Main App** → Saves image URLs to `ExtensionStorage`
2. **Widget** → Reads URLs from `ExtensionStorage` in `TimelineProvider`
3. **Widget** → Loads images synchronously and displays them

### Key Components

#### Main App (`app/index.tsx`)

- Configures widget images on app launch
- Provides UI to manually change widget images
- Uses `ExtensionStorage` to communicate with widget

#### Widget Configuration (`widget-config.ts`)

- Manages image URLs for different times
- Provides functions for API integration
- Handles ExtensionStorage operations

#### Widget (`targets/widget/widgets.swift`)

- `TimelineProvider`: Loads images synchronously
- `SimpleEntry`: Contains image data and URL
- `widgetEntryView`: Displays full-screen images

## 📋 Prerequisites

- **iOS 16+** (for widgets)
- **Xcode 16+**
- **Expo SDK 53+**
- **CocoaPods 1.16.2+**
- **macOS 15 Sequoia+**

## 🚀 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd mywidget
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure iOS settings**

   - Update `app.json` with your Apple Team ID
   - Ensure App Groups are configured correctly

4. **Build the project**

   ```bash
   npx expo prebuild -p ios --clean
   ```

5. **Open in Xcode**
   ```bash
   xed ios
   ```

## 🎯 Usage

### Running the App

1. Open the project in Xcode
2. Run the main app on your device/simulator
3. The app will automatically configure widget images

### Using the Widget

1. Add the widget to your home screen
2. Widget will show images based on current time
3. Use the main app to manually change images

### API Integration

To integrate with your API, modify `widget-config.ts`:

```typescript
export const updateWidgetImagesFromAPI = async () => {
  try {
    const apiResponse = await fetch("https://your-api.com/widget-images");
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
```

## 🔧 Configuration

### App Groups

The project uses App Groups to share data between the main app and widget:

- **Group ID**: `group.com.facupascale.mywidget`
- **Configured in**: `app.json` under `ios.entitlements`

### Network Permissions

Widget has network permissions configured for loading external images:

- **NSAppTransportSecurity**: Allows arbitrary loads
- **Configured in**: `app.json` under plugin configuration

### Image URLs

Currently using placeholder images from Picsum Photos:

- **9 AM**: `https://picsum.photos/200/200?random=1`
- **12 PM**: `https://picsum.photos/200/200?random=2`
- **4 PM**: `https://picsum.photos/200/200?random=3`
- **2 PM**: `https://picsum.photos/200/200?random=4`

## 🐛 Troubleshooting

### Widget Not Showing Images

1. Ensure the main app has been run at least once
2. Check that App Groups are properly configured
3. Verify network permissions are set
4. Check Xcode console for error messages

### Images Not Loading

1. Verify URLs are accessible
2. Check network connectivity
3. Ensure `NSAppTransportSecurity` is configured
4. Look for loading errors in console logs

### Manual Control Not Working

1. Ensure `ExtensionStorage.reloadWidget()` is called
2. Check that forced image keys are set correctly
3. Verify widget timeline is refreshing

## 📁 Project Structure

```
mywidget/
├── app/
│   ├── index.tsx              # Main app UI
│   └── _layout.tsx            # App layout
├── targets/
│   └── widget/
│       ├── widgets.swift       # Widget implementation
│       ├── Info.plist          # Widget configuration
│       └── Assets.xcassets/    # Widget assets
├── widget-config.ts           # Widget configuration logic
├── app.json                   # Expo configuration
└── README.md                  # This file
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Expo](https://expo.dev/) for the development platform
- [@bacons/apple-targets](https://github.com/EvanBacon/expo-apple-targets) for widget support
- [Picsum Photos](https://picsum.photos/) for placeholder images
