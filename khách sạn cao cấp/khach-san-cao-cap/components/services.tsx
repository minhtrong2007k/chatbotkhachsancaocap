"use client"

import { Wifi, Utensils, Dumbbell, Waves, ConciergeBell as Concierge, Sparkles } from "lucide-react"

const services = [
  {
    icon: Wifi,
    title: "WiFi Tốc độ cao",
    description: "Kết nối internet siêu tốc trong toàn bộ khách sạn",
  },
  {
    icon: Utensils,
    title: "Nhà hàng 5 sao",
    description: "Ẩm thực quốc tế và địa phương hạng sang",
  },
  {
    icon: Dumbbell,
    title: "Phòng tập Gym",
    description: "Trang thiết bị hiện đại cho sức khỏe của bạn",
  },
  {
    icon: Waves,
    title: "Hồ bơi vô cực",
    description: "Thư giãn tại hồ bơi sang trọng trên tầng thượng",
  },
  {
    icon: Concierge,
    title: "Dịch vụ Concierge",
    description: "Hỗ trợ 24/7 cho mọi nhu cầu của bạn",
  },
  {
    icon: Sparkles,
    title: "Spa & Wellness",
    description: "Chăm sóc sức khỏe toàn diện với dịch vụ spa cao cấp",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-2">Dịch vụ</p>
          <h2 className="text-4xl font-serif font-bold text-foreground">Tiện ích hạng sang</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-background p-8 rounded-lg border border-border hover:border-primary/50 transition-all hover:shadow-lg"
              >
                <Icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
