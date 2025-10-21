"use client"

export default function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-96 rounded-lg overflow-hidden">
            <img src="/luxury-hotel-room-elegant-design.jpg" alt="Phòng khách sạn" className="w-full h-full object-cover" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <p className="text-primary font-medium tracking-widest uppercase text-sm mb-2">Về chúng tôi</p>
              <h2 className="text-4xl font-serif font-bold text-foreground">Trải nghiệm sang trọng không tưởng</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Luxury Hotel là biểu tượng của sự tinh tế và đẳng cấp tại trung tâm Thành phố Hồ Chí Minh. Với hơn 20 năm
              kinh nghiệm, chúng tôi cam kết mang đến cho quý khách những trải nghiệm lưu trú tuyệt vời nhất.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Mỗi chi tiết được thiết kế với tỉ mỉ, từ kiến trúc hiện đại đến dịch vụ chuyên nghiệp, tất cả nhằm đảm bảo
              sự thoải mái tối đa cho quý khách.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">150+</p>
                <p className="text-sm text-muted-foreground">Phòng ốc</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">5★</p>
                <p className="text-sm text-muted-foreground">Đánh giá</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">20+</p>
                <p className="text-sm text-muted-foreground">Năm kinh nghiệm</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
