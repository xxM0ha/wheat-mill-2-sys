from django.db import models


class WheatShipment(models.Model):
    """شحنة حنطة - Wheat shipment entry."""
    quantity = models.FloatField(verbose_name='الكمية (طن)')
    moisture = models.FloatField(verbose_name='نسبة الرطوبة (%)')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'شحنة حنطة'
        verbose_name_plural = 'شحنات الحنطة'
        ordering = ['created_at']

    def __str__(self):
        return f'شحنة {self.quantity} طن - رطوبة {self.moisture}%'


class ResultData(models.Model):
    """بيانات النتائج - Result data for flour/bran percentages."""
    moisture = models.FloatField(default=0, verbose_name='نسبة الرطوبة (%)')
    flour_percentage = models.FloatField(default=0, verbose_name='نسبة الطحين (%)')
    bran_percentage = models.FloatField(default=0, verbose_name='نسبة النخالة (%)')
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'بيانات النتائج'
        verbose_name_plural = 'بيانات النتائج'

    def __str__(self):
        return f'طحين {self.flour_percentage}% - نخالة {self.bran_percentage}%'

    @property
    def impurities_percentage(self):
        return max(0, 100 - self.flour_percentage - self.bran_percentage)


class PriceData(models.Model):
    """الأسعار - Price data for each item."""
    flour_price = models.FloatField(default=0, verbose_name='سعر كيس الطحين (IQD)')
    bran_price = models.FloatField(default=0, verbose_name='سعر كيس النخالة (IQD)')
    impurities_price = models.FloatField(default=0, verbose_name='سعر كيس الشوائب (IQD)')
    bags_per_ton = models.FloatField(default=20, verbose_name='عدد الأكياس في الطن')
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'بيانات الأسعار'
        verbose_name_plural = 'بيانات الأسعار'

    def __str__(self):
        return f'طحين {self.flour_price} IQD - نخالة {self.bran_price} IQD'


# ==================== كسر الحنطة (Wheat Break) ====================

class WheatBreakShipment(models.Model):
    """شحنة كسر حنطة - Wheat break shipment entry."""
    quantity = models.FloatField(verbose_name='الكمية (طن)')
    price = models.FloatField(verbose_name='سعر الكسر (IQD)')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'شحنة كسر حنطة'
        verbose_name_plural = 'شحنات كسر الحنطة'
        ordering = ['created_at']

    def __str__(self):
        return f'كسر حنطة {self.quantity} طن - سعر {self.price} IQD'


class WheatBreakResultData(models.Model):
    """بيانات نتائج كسر الحنطة - No water growth."""
    wheat_break_percentage = models.FloatField(default=0, verbose_name='نسبة كسر الحنطة (%)')
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'بيانات نتائج كسر الحنطة'
        verbose_name_plural = 'بيانات نتائج كسر الحنطة'

    def __str__(self):
        return f'كسر حنطة: {self.wheat_break_percentage}%'

    @property
    def impurities_percentage(self):
        return max(0, 100 - self.wheat_break_percentage)


class WheatBreakPriceData(models.Model):
    """أسعار كسر الحنطة - Price data for wheat break."""
    wheat_break_price = models.FloatField(default=0, verbose_name='سعر كيس كسر الحنطة (IQD)')
    impurities_price = models.FloatField(default=0, verbose_name='سعر كيس الشوائب (IQD)')
    bags_per_ton = models.FloatField(default=20, verbose_name='عدد الأكياس في الطن')
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'أسعار كسر الحنطة'
        verbose_name_plural = 'أسعار كسر الحنطة'

    def __str__(self):
        return f'كسر حنطة: {self.wheat_break_price} IQD'


# ==================== الرواتب والمصاريف - طحين الصفر (Zero Flour Salaries & Expenses) ====================

class FlourWage(models.Model):
    """رواتب طحين الصفر - Flour system salary entry."""
    employee_name = models.CharField(max_length=255, verbose_name='اسم الموظف')
    position = models.CharField(max_length=255, verbose_name='المنصب')
    amount = models.FloatField(verbose_name='المبلغ (IQD)')
    advance = models.FloatField(default=0, verbose_name='السلف (IQD)')
    date = models.DateField(verbose_name='التاريخ')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'راتب طحين'
        verbose_name_plural = 'رواتب الطحين'
        ordering = ['created_at']

    def __str__(self):
        return f'{self.employee_name} - {self.position}: {self.amount} IQD'


class FlourExpense(models.Model):
    """مصاريف طحين الصفر - Flour system expense entry."""
    description = models.CharField(max_length=255, verbose_name='الوصف')
    amount = models.FloatField(verbose_name='المبلغ (IQD)')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'مصروف طحين'
        verbose_name_plural = 'مصاريف الطحين'
        ordering = ['created_at']

    def __str__(self):
        return f'{self.description}: {self.amount} IQD'


# ==================== الرواتب والمصاريف - كسر الحنطة (Wheat Break Salaries & Expenses) ====================

class WBWage(models.Model):
    """رواتب كسر الحنطة - Wheat break salary entry."""
    employee_name = models.CharField(max_length=255, verbose_name='اسم الموظف')
    position = models.CharField(max_length=255, verbose_name='المنصب')
    amount = models.FloatField(verbose_name='المبلغ (IQD)')
    advance = models.FloatField(default=0, verbose_name='السلف (IQD)')
    date = models.DateField(verbose_name='التاريخ')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'راتب كسر حنطة'
        verbose_name_plural = 'رواتب كسر الحنطة'
        ordering = ['created_at']

    def __str__(self):
        return f'{self.employee_name} - {self.position}: {self.amount} IQD'


class WBExpense(models.Model):
    """مصاريف كسر الحنطة - Wheat break expense entry."""
    description = models.CharField(max_length=255, verbose_name='الوصف')
    amount = models.FloatField(verbose_name='المبلغ (IQD)')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'مصروف كسر حنطة'
        verbose_name_plural = 'مصاريف كسر الحنطة'
        ordering = ['created_at']

    def __str__(self):
        return f'{self.description}: {self.amount} IQD'

