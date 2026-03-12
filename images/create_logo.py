from PIL import Image, ImageDraw, ImageFont

# 创建 144x144 的图片
size = 144
img = Image.new('RGB', (size, size), color='#FFFFFF')
draw = ImageDraw.Draw(img)

# 主色调（与小程序主题色一致）
primary_color = (65, 105, 225)  # #4169E1
secondary_color = (100, 149, 237)  # #6495ED

# 绘制圆角矩形背景（笔记本形状）
margin = 20
notebook_rect = [margin, margin, size - margin, size - margin]
draw.rounded_rectangle(notebook_rect, radius=12, fill=primary_color, outline=secondary_color, width=3)

# 绘制笔记本内页线条
line_spacing = 12
start_y = margin + 35
for i in range(5):
    y = start_y + i * line_spacing
    draw.line([(margin + 10, y), (size - margin - 10, y)], fill=(255, 255, 255, 180), width=2)

# 绘制左侧装订线
draw.line([(margin + 8, margin + 15), (margin + 8, size - margin - 15)], fill=(255, 255, 255, 200), width=3)

# 绘制笔的图标（简化的钢笔形状）
pen_color = (255, 255, 255)
# 笔身
pen_points = [
    (size - 45, size - 55),
    (size - 35, size - 45),
    (size - 55, size - 25),
    (size - 65, size - 35)
]
draw.polygon(pen_points, fill=pen_color)
# 笔尖
draw.line([(size - 55, size - 25), (size - 60, size - 20)], fill=pen_color, width=2)

# 保存为 PNG
img.save('logo.png', 'PNG')
print('✅ Logo 已生成：logo.png (144x144)')

# 同时生成一个 512x512 的大版本用于其他场景
size_large = 512
img_large = Image.new('RGB', (size_large, size_large), color='#FFFFFF')
draw_large = ImageDraw.Draw(img_large)

# 按比例放大绘制
margin_large = int(margin * size_large / size)
notebook_rect_large = [margin_large, margin_large, size_large - margin_large, size_large - margin_large]
draw_large.rounded_rectangle(notebook_rect_large, radius=42, fill=primary_color, outline=secondary_color, width=10)

line_spacing_large = int(line_spacing * size_large / size)
start_y_large = margin_large + 125
for i in range(5):
    y = start_y_large + i * line_spacing_large
    draw_large.line([(margin_large + 35, y), (size_large - margin_large - 35, y)], fill=(255, 255, 255, 180), width=7)

draw_large.line([(margin_large + 28, margin_large + 53), (margin_large + 28, size_large - margin_large - 53)], fill=(255, 255, 255, 200), width=10)

pen_points_large = [
    (size_large - 162, size_large - 195),
    (size_large - 127, size_large - 160),
    (size_large - 197, size_large - 90),
    (size_large - 232, size_large - 125)
]
draw_large.polygon(pen_points_large, fill=pen_color)
draw_large.line([(size_large - 197, size_large - 90), (size_large - 215, size_large - 72)], fill=pen_color, width=7)

img_large.save('logo_512.png', 'PNG')
print('✅ 大版本已生成：logo_512.png (512x512)')
