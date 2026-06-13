from django.db import models


class Category(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)

    class Meta:
        verbose_name_plural = "categories"

    def __str__(self):
        return self.name


class Product(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='products')
    brand = models.CharField(max_length=100)
    stock = models.IntegerField(default=0)
    rating = models.FloatField(default=0.0)
    image_url = models.URLField(blank=True)
    specs = models.JSONField(default=dict)  # flexible specs like RAM, storage etc.
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
