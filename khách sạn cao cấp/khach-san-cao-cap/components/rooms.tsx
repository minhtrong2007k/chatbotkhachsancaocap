"use client"

const rooms = [
  {
    name: "Phòng Tiêu chuẩn",
    price: "2.500.000",
    image: "/luxury-hotel-standard-room-modern.jpg",
    features: ["WiFi miễn phí", "Tivi 55 inch", "Minibar", "Phòng tắm sang trọng"],
  },
  {
    name: "Phòng Deluxe",
    price: "4.500.000",
    image: "/luxury-hotel-deluxe-room-elegant.jpg",
    features: ["WiFi miễn phí", "Tivi 65 inch", "Minibar", "Ban công riêng", "Bồn tắm Jacuzzi"],
  },
  {
    name: "Suite Tổng thống",
    price: "8.500.000",
    image: "/luxury-hotel-presidential-suite-premium.jpg",
    features: ["WiFi miễn phí", "Tivi 75 inch", "Minibar", "Ban công rộng", "Bồn tắm Jacuzzi", "Phòng khách riêng"],
  },
]

export default function Rooms() {
  return (
    <section id="rooms" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-2">Phòng ốc</p>
          <h2 className="text-4xl font-serif font-bold text-foreground">Lựa chọn phòng của bạn</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div
              key={index}
              className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image || "/placeholder.svg"}
                  alt={room.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-2">{room.name}</h3>
                <p className="text-2xl font-bold text-primary mb-4">
                  {room.price}₫<span className="text-sm text-muted-foreground">/đêm</span>
                </p>
                <ul className="space-y-2 mb-6">
                  {room.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium">
                  Đặt phòng
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
