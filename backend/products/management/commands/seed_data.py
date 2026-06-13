"""
Management command to seed the database with sample products.
Run: python manage.py seed_data
"""
from django.core.management.base import BaseCommand
from products.models import Category, Product


SAMPLE_DATA = [
    {
        "category": {"name": "Laptops", "slug": "laptops"},
        "products": [
            {
                "name": "Lenovo IdeaPad Slim 5",
                "brand": "Lenovo",
                "price": 45999,
                "stock": 15,
                "rating": 4.3,
                "description": "Lightweight laptop with AMD Ryzen 5 processor, ideal for students and professionals.",
                "image_url": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
                "specs": {"RAM": "8GB", "Storage": "512GB SSD", "Display": "15.6 inch FHD", "Processor": "AMD Ryzen 5 5500U", "Battery": "15 hours"},
            },
            {
                "name": "HP Pavilion 15",
                "brand": "HP",
                "price": 52999,
                "stock": 10,
                "rating": 4.1,
                "description": "Powerful HP laptop with Intel Core i5, great for multitasking and light gaming.",
                "image_url": "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400",
                "specs": {"RAM": "16GB", "Storage": "512GB SSD", "Display": "15.6 inch FHD IPS", "Processor": "Intel Core i5-12th Gen", "Battery": "8 hours"},
            },
            {
                "name": "ASUS VivoBook 14",
                "brand": "ASUS",
                "price": 38999,
                "stock": 20,
                "rating": 4.0,
                "description": "Compact and affordable laptop with good battery life for everyday use.",
                "image_url": "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400",
                "specs": {"RAM": "8GB", "Storage": "256GB SSD", "Display": "14 inch FHD", "Processor": "Intel Core i3-11th Gen", "Battery": "12 hours"},
            },
            {
                "name": "Dell Inspiron 15",
                "brand": "Dell",
                "price": 61999,
                "stock": 8,
                "rating": 4.5,
                "description": "Premium Dell laptop with excellent build quality and performance for professionals.",
                "image_url": "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400",
                "specs": {"RAM": "16GB", "Storage": "1TB SSD", "Display": "15.6 inch FHD IPS", "Processor": "Intel Core i7-12th Gen", "Battery": "10 hours"},
            },
        ],
    },
    {
        "category": {"name": "Smartphones", "slug": "smartphones"},
        "products": [
            {
                "name": "Samsung Galaxy M34",
                "brand": "Samsung",
                "price": 18999,
                "stock": 50,
                "rating": 4.4,
                "description": "Feature-packed mid-range Samsung phone with 6000mAh battery and 120Hz display.",
                "image_url": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
                "specs": {"RAM": "6GB", "Storage": "128GB", "Display": "6.5 inch Super AMOLED 120Hz", "Camera": "50MP Triple", "Battery": "6000mAh"},
            },
            {
                "name": "Redmi Note 13 Pro",
                "brand": "Xiaomi",
                "price": 22999,
                "stock": 35,
                "rating": 4.3,
                "description": "Xiaomi's flagship killer with 200MP camera and 67W fast charging.",
                "image_url": "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400",
                "specs": {"RAM": "8GB", "Storage": "256GB", "Display": "6.67 inch AMOLED 120Hz", "Camera": "200MP Triple", "Battery": "5100mAh"},
            },
            {
                "name": "Realme 12 Pro+",
                "brand": "Realme",
                "price": 27999,
                "stock": 25,
                "rating": 4.2,
                "description": "Premium Realme phone with periscope zoom camera and sleek design.",
                "image_url": "https://images.unsplash.com/photo-1592899677977-9c10002761d4?w=400",
                "specs": {"RAM": "12GB", "Storage": "256GB", "Display": "6.7 inch AMOLED 120Hz", "Camera": "50MP Periscope Zoom", "Battery": "5000mAh"},
            },
        ],
    },
    {
        "category": {"name": "Accessories", "slug": "accessories"},
        "products": [
            {
                "name": "boAt Rockerz 450 Pro",
                "brand": "boAt",
                "price": 1499,
                "stock": 100,
                "rating": 4.1,
                "description": "Wireless Bluetooth headphones with 70 hours playback and deep bass.",
                "image_url": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
                "specs": {"Type": "Over-ear", "Connectivity": "Bluetooth 5.0", "Battery": "70 hours", "Driver": "40mm"},
            },
            {
                "name": "Logitech MX Master 3",
                "brand": "Logitech",
                "price": 8999,
                "stock": 30,
                "rating": 4.8,
                "description": "Professional wireless mouse with ultra-fast scroll and ergonomic design.",
                "image_url": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
                "specs": {"Connectivity": "Bluetooth + USB", "DPI": "200-8000", "Battery": "70 days", "Buttons": "7 programmable"},
            },
            {
                "name": "Anker 65W GaN Charger",
                "brand": "Anker",
                "price": 2499,
                "stock": 60,
                "rating": 4.6,
                "description": "Compact GaN charger supporting 65W fast charging for laptops and phones.",
                "image_url": "https://images.unsplash.com/photo-1608376630927-c1d87b5bd5c2?w=400",
                "specs": {"Power": "65W", "Ports": "2x USB-C + 1x USB-A", "Technology": "GaN II", "Compatibility": "Universal"},
            },
        ],
    },
]


class Command(BaseCommand):
    help = 'Seed the database with sample product data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding database...')

        for section in SAMPLE_DATA:
            cat_data = section["category"]
            category, _ = Category.objects.get_or_create(
                slug=cat_data["slug"],
                defaults={"name": cat_data["name"]}
            )
            for p in section["products"]:
                Product.objects.get_or_create(
                    name=p["name"],
                    defaults={**p, "category": category}
                )
            self.stdout.write(f'  ✓ {cat_data["name"]} seeded')

        self.stdout.write(self.style.SUCCESS('Database seeded successfully!'))
