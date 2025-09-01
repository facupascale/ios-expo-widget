import WidgetKit
import SwiftUI

struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> SimpleEntry {
        SimpleEntry(date: Date(), imageData: nil, imageURL: "")
    }

    func getSnapshot(in context: Context, completion: @escaping (SimpleEntry) -> ()) {
        let imageURL = getImageURLFromStorage()
        let imageData = loadImageData(from: imageURL)
        let entry = SimpleEntry(date: Date(), imageData: imageData, imageURL: imageURL)
        completion(entry)
    }
    
    func getTimeline(in context: Context, completion: @escaping (Timeline<Entry>) -> ()) {
        var entries: [SimpleEntry] = []

        let imageURL = getImageURLFromStorage()
        let imageData = loadImageData(from: imageURL)
        
        let currentDate = Date()
        for hourOffset in 0 ..< 5 {
            let entryDate = Calendar.current.date(byAdding: .hour, value: hourOffset, to: currentDate)!
            let entry = SimpleEntry(date: entryDate, imageData: imageData, imageURL: imageURL)
            entries.append(entry)
        }

        let timeline = Timeline(entries: entries, policy: .atEnd)
        completion(timeline)
    }
    
    private func getImageURLFromStorage() -> String {
        let defaults = UserDefaults(suiteName: "group.com.facupascale.mywidget")
        
        if let forcedImage = defaults?.string(forKey: "forced_image"), !forcedImage.isEmpty {
            let imageKey = "image_\(forcedImage)"
            return defaults?.string(forKey: imageKey) ?? ""
        }
        
        let calendar = Calendar.current
        let hour = calendar.component(.hour, from: Date())
        
        let imageKey: String
        if hour >= 6 && hour < 12 {
            imageKey = "image_9am"
        } else if hour >= 12 && hour < 16 {
            imageKey = "image_12pm"
        } else if hour >= 16 && hour < 20 {
            imageKey = "image_4pm"
        } else {
            imageKey = "image_2pm"
        }
        
        return defaults?.string(forKey: imageKey) ?? ""
    }
    
    private func loadImageData(from urlString: String) -> Data? {
        guard let url = URL(string: urlString) else {
            return nil
        }
        
        do {
            return try Data(contentsOf: url)
        } catch {
            return nil
        }
    }
}

struct SimpleEntry: TimelineEntry {
    let date: Date
    let imageData: Data?
    let imageURL: String
}

struct widgetEntryView : View {
    var entry: Provider.Entry
  
    func getUserName() -> String {
    let defaults = UserDefaults(suiteName: "group.com.facupascale.mywidget")
    return defaults?.string(forKey: "name") ?? "No Name"
  }

    var body: some View {
        if let imageData = entry.imageData, let uiImage = UIImage(data: imageData) {
            Image(uiImage: uiImage)
                .resizable()
                .aspectRatio(contentMode: .fill)
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .clipped()
        } else {
            Rectangle()
                .fill(Color.gray.opacity(0.3))
                .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
    }
}

struct widget: Widget {
    let kind: String = "widget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: Provider()) { entry in
            widgetEntryView(entry: entry)
                .containerBackground(.fill.tertiary, for: .widget)
        }
        .configurationDisplayName("My Widget")
        .description("Muestra imágenes según la hora del día")
        .supportedFamilies([.systemSmall, .systemMedium])
    }
}

#Preview(as: .systemSmall) {
    widget()
} timeline: {
    SimpleEntry(date: .now, imageData: nil, imageURL: "")
    SimpleEntry(date: .now, imageData: nil, imageURL: "")
}
