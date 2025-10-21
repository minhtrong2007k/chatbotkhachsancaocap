"use client"

export default function Hero() {
  return (
    <section className="pt-20 min-h-screen flex items-center justify-center bg-gradient-to-b from-muted to-background relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/luxury-hotel-lobby-elegant-interior.jpg"
          alt="Khách sạn cao cấp"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6">
          <p className="text-primary font-medium tracking-widest uppercase text-sm">Chào mừng đến với</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-foreground text-balance">
            Luxury Hotel
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Trải nghiệm sang trọng và tinh tế tại trung tâm Thành phố Hồ Chí Minh
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium">
              Đặt phòng ngay
            </button>
            <button className="px-8 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-medium">
              Tìm hiểu thêm
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
