import base64
import struct
import zlib

def create_png_icon(color, active=False, icon_type='home'):
    """创建简单的 81x81 PNG 图标"""
    width = 81
    height = 81
    
    # 颜色定义 (RGB)
    colors = {
        'home': (100, 100, 100) if not active else (65, 105, 225),
        'note': (100, 100, 100) if not active else (65, 105, 225),
        'quote': (100, 100, 100) if not active else (65, 105, 225),
    }
    
    r, g, b = colors.get(icon_type, (100, 100, 100))
    
    # 创建简单的 PNG 数据
    def make_png(w, h, rgb_func):
        def png_chunk(chunk_type, data):
            chunk_len = struct.pack('>I', len(data))
            chunk_crc = struct.pack('>I', zlib.crc32(chunk_type + data) & 0xffffffff)
            return chunk_len + chunk_type + data + chunk_crc
        
        # PNG signature
        signature = b'\x89PNG\r\n\x1a\n'
        
        # IHDR chunk
        ihdr_data = struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0)
        ihdr = png_chunk(b'IHDR', ihdr_data)
        
        # IDAT chunk (image data)
        raw_data = b''
        for y in range(h):
            raw_data += b'\x00'  # filter byte
            for x in range(w):
                r, g, b = rgb_func(x, y, w, h)
                raw_data += bytes([r, g, b])
        
        compressed = zlib.compress(raw_data, 9)
        idat = png_chunk(b'IDAT', compressed)
        
        # IEND chunk
        iend = png_chunk(b'IEND', b'')
        
        return signature + ihdr + idat + iend
    
    # 根据图标类型绘制不同形状
    def get_pixel(x, y, w, h):
        cx, cy = w // 2, h // 2
        
        if icon_type == 'home':
            # 房子形状
            if y < h // 3:
                # 屋顶（三角形）
                roof_top = h // 6
                roof_width = (y - roof_top) * (w // 3) / (h // 3 - roof_top)
                if abs(x - cx) <= roof_width + 5:
                    return (r, g, b)
            elif y >= h // 3 and y < h * 2 // 3:
                # 房体（矩形）
                if abs(x - cx) <= w // 4:
                    return (r, g, b)
            elif y >= h * 2 // 3:
                # 门
                if abs(x - cx) <= w // 8 and y < h * 3 // 4:
                    return (r, g, b)
        
        elif icon_type == 'note':
            # 笔记/文档形状
            if abs(x - cx) <= w // 4 and y > h // 4 and y < h * 3 // 4:
                return (r, g, b)
            # 横线装饰
            if abs(x - cx) <= w // 5 and y % 10 < 3:
                return (r, g, b)
        
        elif icon_type == 'quote':
            # 引号形状（圆形）
            dx = x - cx
            dy = y - cy
            if dx * dx + dy * dy <= (w // 4) ** 2:
                return (r, g, b)
        
        return (255, 255, 255)  # 白色背景
    
    png_data = make_png(width, height, get_pixel)
    return png_data

# 创建 6 个图标
icons = [
    ('home.png', 'home', False),
    ('home-active.png', 'home', True),
    ('note.png', 'note', False),
    ('note-active.png', 'note', True),
    ('quote.png', 'quote', False),
    ('quote-active.png', 'quote', True),
]

for filename, icon_type, active in icons:
    png_data = create_png_icon(None, active, icon_type)
    with open(filename, 'wb') as f:
        f.write(png_data)
    print(f'Created: {filename}')

print('All icons created!')
