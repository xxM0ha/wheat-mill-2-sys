from django.urls import path
from . import views

urlpatterns = [
    path('health/', views.health_check, name='health_check'),

    # Shipments
    path('shipments/', views.shipment_list, name='shipment_list'),
    path('shipments/<int:pk>/', views.shipment_detail, name='shipment_detail'),

    # Results
    path('results/', views.result_data, name='result_data'),

    # Prices
    path('prices/', views.price_data, name='price_data'),

    # Flour Wages & Expenses
    path('wages/', views.flour_wage_list, name='flour_wage_list'),
    path('wages/<int:pk>/', views.flour_wage_delete, name='flour_wage_delete'),
    path('wages/<int:pk>/update/', views.flour_wage_update, name='flour_wage_update'),
    path('expenses/', views.flour_expense_list, name='flour_expense_list'),
    path('expenses/<int:pk>/', views.flour_expense_detail, name='flour_expense_detail'),

    # ==================== كسر الحنطة (Wheat Break) ====================
    path('wb/shipments/', views.wb_shipment_list, name='wb_shipment_list'),
    path('wb/shipments/<int:pk>/', views.wb_shipment_detail, name='wb_shipment_detail'),
    path('wb/results/', views.wb_result_data, name='wb_result_data'),
    path('wb/prices/', views.wb_price_data, name='wb_price_data'),

    # WB Wages & Expenses
    path('wb/wages/', views.wb_wage_list, name='wb_wage_list'),
    path('wb/wages/<int:pk>/', views.wb_wage_delete, name='wb_wage_delete'),
    path('wb/wages/<int:pk>/update/', views.wb_wage_update, name='wb_wage_update'),
    path('wb/expenses/', views.wb_expense_list, name='wb_expense_list'),
    path('wb/expenses/<int:pk>/', views.wb_expense_detail, name='wb_expense_detail'),

    # ==================== الوكلاء (Agents) ====================
    path('agents/', views.agents_proxy, name='agents_proxy'),

    # ==================== الإنتاج (Production) ====================
    path('production/', views.production_proxy, name='production_proxy'),
    path('production/daily-range/', views.production_daily_range, name='production_daily_range'),
]
