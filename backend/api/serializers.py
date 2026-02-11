from rest_framework import serializers
from .models import (
    WheatShipment, ResultData, PriceData,
    WheatBreakShipment, WheatBreakResultData, WheatBreakPriceData,
    FlourWage, FlourExpense, WBWage, WBExpense,
)


class WheatShipmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = WheatShipment
        fields = ['id', 'quantity', 'moisture', 'created_at']
        read_only_fields = ['id', 'created_at']


class ResultDataSerializer(serializers.ModelSerializer):
    impurities_percentage = serializers.FloatField(read_only=True)

    class Meta:
        model = ResultData
        fields = ['id', 'moisture', 'flour_percentage', 'bran_percentage', 'impurities_percentage', 'updated_at']
        read_only_fields = ['id', 'updated_at']


class PriceDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = PriceData
        fields = ['id', 'flour_price', 'bran_price', 'impurities_price', 'bags_per_ton', 'updated_at']
        read_only_fields = ['id', 'updated_at']


# ==================== كسر الحنطة (Wheat Break) ====================

class WheatBreakShipmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = WheatBreakShipment
        fields = ['id', 'quantity', 'price', 'created_at']
        read_only_fields = ['id', 'created_at']


class WheatBreakResultDataSerializer(serializers.ModelSerializer):
    impurities_percentage = serializers.FloatField(read_only=True)

    class Meta:
        model = WheatBreakResultData
        fields = ['id', 'wheat_break_percentage', 'impurities_percentage', 'updated_at']
        read_only_fields = ['id', 'updated_at']


class WheatBreakPriceDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = WheatBreakPriceData
        fields = ['id', 'wheat_break_price', 'impurities_price', 'bags_per_ton', 'updated_at']
        read_only_fields = ['id', 'updated_at']


# ==================== الرواتب والمصاريف (Salaries & Expenses) ====================

class FlourWageSerializer(serializers.ModelSerializer):
    class Meta:
        model = FlourWage
        fields = ['id', 'employee_name', 'position', 'amount', 'advance', 'date', 'created_at']
        read_only_fields = ['id', 'created_at']


class FlourExpenseSerializer(serializers.ModelSerializer):
    class Meta:
        model = FlourExpense
        fields = ['id', 'description', 'amount', 'created_at']
        read_only_fields = ['id', 'created_at']


class WBWageSerializer(serializers.ModelSerializer):
    class Meta:
        model = WBWage
        fields = ['id', 'employee_name', 'position', 'amount', 'advance', 'date', 'created_at']
        read_only_fields = ['id', 'created_at']


class WBExpenseSerializer(serializers.ModelSerializer):
    class Meta:
        model = WBExpense
        fields = ['id', 'description', 'amount', 'created_at']
        read_only_fields = ['id', 'created_at']
