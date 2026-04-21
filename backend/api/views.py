from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import (
    WheatShipment, ResultData, PriceData,
    WheatBreakShipment, WheatBreakResultData, WheatBreakPriceData,
    FlourWage, FlourExpense, WBWage, WBExpense,
)
from .serializers import (
    WheatShipmentSerializer, ResultDataSerializer, PriceDataSerializer,
    WheatBreakShipmentSerializer, WheatBreakResultDataSerializer, WheatBreakPriceDataSerializer,
    FlourWageSerializer, FlourExpenseSerializer, WBWageSerializer, WBExpenseSerializer,
)


@api_view(['GET'])
def health_check(request):
    """Health check endpoint."""
    return Response({'status': 'healthy', 'message': 'النبراس API is running'})


# ==================== Wheat Shipments ====================

@api_view(['GET', 'POST'])
def shipment_list(request):
    """List all shipments or create a new one."""
    if request.method == 'GET':
        shipments = WheatShipment.objects.all()
        serializer = WheatShipmentSerializer(shipments, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = WheatShipmentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE', 'PATCH'])
def shipment_detail(request, pk):
    """Delete or update a shipment."""
    try:
        shipment = WheatShipment.objects.get(pk=pk)
    except WheatShipment.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'DELETE':
        shipment.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    elif request.method == 'PATCH':
        serializer = WheatShipmentSerializer(shipment, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ==================== Result Data ====================

@api_view(['GET', 'PUT'])
def result_data(request):
    """Get or update result data (single record)."""
    obj, _ = ResultData.objects.get_or_create(pk=1)

    if request.method == 'GET':
        serializer = ResultDataSerializer(obj)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = ResultDataSerializer(obj, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ==================== Price Data ====================

@api_view(['GET', 'PUT'])
def price_data(request):
    """Get or update price data (single record)."""
    obj, _ = PriceData.objects.get_or_create(pk=1)

    if request.method == 'GET':
        serializer = PriceDataSerializer(obj)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = PriceDataSerializer(obj, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ==================== كسر الحنطة (Wheat Break) ====================

@api_view(['GET', 'POST'])
def wb_shipment_list(request):
    """List all wheat break shipments or create a new one."""
    if request.method == 'GET':
        shipments = WheatBreakShipment.objects.all()
        serializer = WheatBreakShipmentSerializer(shipments, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = WheatBreakShipmentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE', 'PATCH'])
def wb_shipment_detail(request, pk):
    """Delete or update a wheat break shipment."""
    try:
        shipment = WheatBreakShipment.objects.get(pk=pk)
    except WheatBreakShipment.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'DELETE':
        shipment.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    elif request.method == 'PATCH':
        serializer = WheatBreakShipmentSerializer(shipment, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT'])
def wb_result_data(request):
    """Get or update wheat break result data (single record)."""
    obj, _ = WheatBreakResultData.objects.get_or_create(pk=1)

    if request.method == 'GET':
        serializer = WheatBreakResultDataSerializer(obj)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = WheatBreakResultDataSerializer(obj, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT'])
def wb_price_data(request):
    """Get or update wheat break price data (single record)."""
    obj, _ = WheatBreakPriceData.objects.get_or_create(pk=1)

    if request.method == 'GET':
        serializer = WheatBreakPriceDataSerializer(obj)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = WheatBreakPriceDataSerializer(obj, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ==================== الأجور (Wages) ====================

@api_view(['GET', 'POST'])
def flour_wage_list(request):
    """List all flour wages or create a new one."""
    if request.method == 'GET':
        wages = FlourWage.objects.all()
        serializer = FlourWageSerializer(wages, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = FlourWageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
def flour_wage_delete(request, pk):
    """Delete a flour wage."""
    try:
        wage = FlourWage.objects.get(pk=pk)
    except FlourWage.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    wage.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(['PATCH'])
def flour_wage_update(request, pk):
    """Update a flour wage (used for adding advance/سلف)."""
    try:
        wage = FlourWage.objects.get(pk=pk)
    except FlourWage.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    serializer = FlourWageSerializer(wage, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ==================== المصاريف (Expenses) ====================

@api_view(['GET', 'POST'])
def flour_expense_list(request):
    """List all flour expenses or create a new one."""
    if request.method == 'GET':
        expenses = FlourExpense.objects.all()
        serializer = FlourExpenseSerializer(expenses, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = FlourExpenseSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE', 'PATCH'])
def flour_expense_detail(request, pk):
    """Delete or update a flour expense."""
    try:
        expense = FlourExpense.objects.get(pk=pk)
    except FlourExpense.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'DELETE':
        expense.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    elif request.method == 'PATCH':
        serializer = FlourExpenseSerializer(expense, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ==================== أجور كسر الحنطة (WB Wages) ====================

@api_view(['GET', 'POST'])
def wb_wage_list(request):
    """List all wheat break wages or create a new one."""
    if request.method == 'GET':
        wages = WBWage.objects.all()
        serializer = WBWageSerializer(wages, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = WBWageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
def wb_wage_delete(request, pk):
    """Delete a wheat break wage."""
    try:
        wage = WBWage.objects.get(pk=pk)
    except WBWage.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    wage.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(['PATCH'])
def wb_wage_update(request, pk):
    """Update a wheat break wage (used for adding advance/سلف)."""
    try:
        wage = WBWage.objects.get(pk=pk)
    except WBWage.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    serializer = WBWageSerializer(wage, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'POST'])
def wb_expense_list(request):
    """List all wheat break expenses or create a new one."""
    if request.method == 'GET':
        expenses = WBExpense.objects.all()
        serializer = WBExpenseSerializer(expenses, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = WBExpenseSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE', 'PATCH'])
def wb_expense_detail(request, pk):
    """Delete or update a wheat break expense."""
    try:
        expense = WBExpense.objects.get(pk=pk)
    except WBExpense.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)

    if request.method == 'DELETE':
        expense.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    elif request.method == 'PATCH':
        serializer = WBExpenseSerializer(expense, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ==================== الوكلاء (Agents) ====================

@api_view(['POST'])
def agents_proxy(request):
    """
    Proxy endpoint to fetch agents data from the government mill system.
    Expects the full curl request data (cookies, form data) from the frontend.
    Parses the returned HTML and extracts the agents grid data.
    """
    import requests as http_requests
    from bs4 import BeautifulSoup
    import re

    try:
        # Get cookies and form data from the request
        cookies_str = request.data.get('cookies', '')
        form_data = request.data.get('form_data', '')

        # Parse cookies string into dict
        cookies = {}
        if cookies_str:
            for cookie in cookies_str.split(';'):
                cookie = cookie.strip()
                if '=' in cookie:
                    key, val = cookie.split('=', 1)
                    cookies[key.strip()] = val.strip()

        # Parse form data
        headers = {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
            'Content-Type': 'application/x-www-form-urlencoded',
            'Origin': 'https://mill.gcgp.gov.iq',
            'Referer': 'https://mill.gcgp.gov.iq/default.aspx',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36',
        }

        url = 'https://mill.gcgp.gov.iq/mill/main_mill.aspx'

        response = http_requests.post(
            url,
            headers=headers,
            cookies=cookies,
            data=form_data,
            verify=False,
            timeout=30,
        )

        # Parse the HTML
        soup = BeautifulSoup(response.content, 'html.parser')

        # Find the GV1 table (agents grid)
        table = soup.find('table', {'id': 'GV1'})
        if not table:
            return Response(
                {'error': 'لم يتم العثور على جدول الوكلاء', 'agents': []},
                status=status.HTTP_200_OK
            )

        # Extract headers
        header_row = table.find('tr', style=re.compile('font-weight:bold'))
        headers_list = []
        if header_row:
            for th in header_row.find_all('th'):
                text = th.get_text(strip=True).replace('\xa0', '')
                headers_list.append(text)

        # Extract data rows
        data_rows = table.find_all('tr', align='center')
        agents = []

        for row in data_rows:
            cells = row.find_all('td')
            if len(cells) >= 11:
                cell_texts = [cell.get_text(strip=True) for cell in cells]
                agent = {
                    'group': cell_texts[1],
                    'number': cell_texts[2],
                    'quantity': cell_texts[3],       # الكمية (كيس)
                    'date': cell_texts[4],           # التاريخ
                    'agent_number': cell_texts[5],   # رقم الوكيل
                    'agent_name': cell_texts[6],     # اسم الوكيل
                    'address': cell_texts[7],        # العنوان
                    'center_number': cell_texts[8],  # رقم المركز
                    'center_name': cell_texts[9],    # اسم المركز
                    'carrier_name': cell_texts[10],  # اسم الناقل
                }
                agents.append(agent)

        return Response({
            'agents': agents,
            'total': len(agents),
            'headers': headers_list,
        })

    except http_requests.exceptions.Timeout:
        return Response(
            {'error': 'انتهت مهلة الاتصال بالخادم الحكومي', 'agents': []},
            status=status.HTTP_504_GATEWAY_TIMEOUT
        )
    except http_requests.exceptions.ConnectionError:
        return Response(
            {'error': 'فشل الاتصال بالخادم الحكومي', 'agents': []},
            status=status.HTTP_502_BAD_GATEWAY
        )
    except Exception as e:
        return Response(
            {'error': f'حدث خطأ: {str(e)}', 'agents': []},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


# ==================== الإنتاج (Production) ====================

# Module-level cached session cookies for mathanti.com
_mathanti_cookies = {}


def _mathanti_login():
    """
    Perform login to mathanti.com and return fresh cookies.
    Steps:
    1. GET /login/ to get CSRF token from cookies
    2. POST /login/ with credentials + CSRF token
    3. Return the session cookies dict
    """
    import requests as http_requests
    import re

    session = http_requests.Session()
    session.headers.update({
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36 Edg/144.0.0.0',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9,ar;q=0.8',
    })

    # Step 1: GET login page to get csrftoken cookie
    login_page = session.get('https://mathanti.com/login/', verify=True, timeout=15)
    login_page.raise_for_status()

    # Extract CSRF token from cookie
    csrf_token = session.cookies.get('csrftoken', '')

    # Also try to extract from the HTML form (csrfmiddlewaretoken)
    csrf_match = re.search(r'name=["\']csrfmiddlewaretoken["\']\s+value=["\']([^"\']+)["\']', login_page.text)
    csrf_form_token = csrf_match.group(1) if csrf_match else csrf_token

    # Step 2: POST login with credentials
    login_data = {
        'csrfmiddlewaretoken': csrf_form_token,
        'username': 'النبراس',
        'password': 'AL_nibras25',
    }

    login_response = session.post(
        'https://mathanti.com/login/',
        data=login_data,
        headers={
            'Content-Type': 'application/x-www-form-urlencoded',
            'Referer': 'https://mathanti.com/login/',
            'Origin': 'https://mathanti.com',
        },
        verify=True,
        timeout=15,
        allow_redirects=True,
    )

    # Check if login succeeded (should redirect away from login page)
    if '/login/' in login_response.url and login_response.status_code == 200:
        # Still on login page — login might have failed
        # But let's still try the cookies as they might work
        pass

    # Build cookies dict
    cookies = {
        'django_language': 'ar',
    }
    for key in ['csrftoken', 'sessionid']:
        val = session.cookies.get(key)
        if val:
            cookies[key] = val

    return cookies


def _get_mathanti_cookies(force_login=False):
    """Get cached cookies or login if needed."""
    global _mathanti_cookies
    if force_login or not _mathanti_cookies.get('sessionid'):
        _mathanti_cookies = _mathanti_login()
    return _mathanti_cookies


def _fetch_production_data(date, device_id, interval, cookies):
    """Fetch production data for a single date. Returns (response, is_ok)."""
    import requests as http_requests

    headers = {
        'Accept': '*/*',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36',
        'Referer': f'https://mathanti.com/view-statistics/217/?date={date}',
    }

    url = f'https://mathanti.com/api/device-chart-data/217/?date={date}&device_id={device_id}&interval={interval}'

    response = http_requests.get(
        url,
        headers=headers,
        cookies=cookies,
        verify=True,
        timeout=15,
    )

    return response


@api_view(['GET'])
def production_proxy(request):
    """
    Proxy endpoint to fetch production/device chart data from mathanti.com.
    Auto-logs in if cookies are expired/invalid.
    Query params: date (YYYY-MM-DD), device_id, interval
    """
    import requests as http_requests

    try:
        date = request.query_params.get('date', '')
        device_id = request.query_params.get('device_id', '6445E28840680013')
        interval = request.query_params.get('interval', '60')

        # Try with cached cookies first
        cookies = _get_mathanti_cookies()
        response = _fetch_production_data(date, device_id, interval, cookies)

        # Check if response is valid JSON (not a redirect to login page)
        is_valid = False
        if response.status_code == 200:
            try:
                data = response.json()
                if 'hourly_data' in data or 'daily_total' in data:
                    is_valid = True
            except Exception:
                pass

        # If not valid, force re-login and retry
        if not is_valid:
            cookies = _get_mathanti_cookies(force_login=True)
            response = _fetch_production_data(date, device_id, interval, cookies)

            if response.status_code == 200:
                try:
                    data = response.json()
                    return Response(data)
                except Exception:
                    return Response(
                        {'error': 'فشل تسجيل الدخول - استجابة غير صالحة'},
                        status=status.HTTP_502_BAD_GATEWAY
                    )
            else:
                return Response(
                    {'error': f'فشل تسجيل الدخول وجلب البيانات: {response.status_code}'},
                    status=response.status_code
                )

        return Response(data)

    except http_requests.exceptions.Timeout:
        return Response(
            {'error': 'انتهت مهلة الاتصال'},
            status=status.HTTP_504_GATEWAY_TIMEOUT
        )
    except http_requests.exceptions.ConnectionError:
        return Response(
            {'error': 'فشل الاتصال بالخادم'},
            status=status.HTTP_502_BAD_GATEWAY
        )
    except Exception as e:
        return Response(
            {'error': f'حدث خطأ: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['GET'])
def production_daily_range(request):
    """
    Fetch daily production totals for a date range.
    Auto-logs in if cookies are expired/invalid.
    Query params: from_date, to_date (YYYY-MM-DD), device_id
    """
    import requests as http_requests
    from datetime import datetime, timedelta
    from concurrent.futures import ThreadPoolExecutor, as_completed

    try:
        from_date_str = request.query_params.get('from_date', '')
        to_date_str = request.query_params.get('to_date', '')
        device_id = request.query_params.get('device_id', '6445E28840680013')

        if not from_date_str or not to_date_str:
            return Response(
                {'error': 'يرجى تحديد تاريخ البداية والنهاية', 'data': []},
                status=status.HTTP_400_BAD_REQUEST
            )

        from_date = datetime.strptime(from_date_str, '%Y-%m-%d')
        to_date = datetime.strptime(to_date_str, '%Y-%m-%d')

        if from_date > to_date:
            from_date, to_date = to_date, from_date

        # Limit range to 90 days
        if (to_date - from_date).days > 90:
            return Response(
                {'error': 'الحد الأقصى للنطاق الزمني 90 يوم', 'data': []},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Ensure we have valid cookies (auto-login if needed)
        cookies = _get_mathanti_cookies()

        # Quick test: try fetching today's data to validate cookies
        test_response = _fetch_production_data(to_date_str, device_id, '60', cookies)
        is_valid = False
        if test_response.status_code == 200:
            try:
                test_data = test_response.json()
                if 'daily_total' in test_data:
                    is_valid = True
            except Exception:
                pass

        if not is_valid:
            # Force re-login
            cookies = _get_mathanti_cookies(force_login=True)

        headers = {
            'Accept': '*/*',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        }

        # Generate list of dates
        dates = []
        current = from_date
        while current <= to_date:
            dates.append(current.strftime('%Y-%m-%d'))
            current += timedelta(days=1)

        def fetch_day(date_str):
            """Fetch daily_total for a single date."""
            try:
                url = f'https://mathanti.com/api/device-chart-data/217/?date={date_str}&device_id={device_id}&interval=60'
                resp = http_requests.get(
                    url, headers=headers, cookies=cookies,
                    verify=True, timeout=15
                )
                if resp.status_code == 200:
                    resp_data = resp.json()
                    return {'date': date_str, 'quantity': resp_data.get('daily_total', 0)}
                return {'date': date_str, 'quantity': 0}
            except Exception:
                return {'date': date_str, 'quantity': 0}

        # Fetch concurrently (max 5 threads)
        results = []
        with ThreadPoolExecutor(max_workers=5) as executor:
            futures = {executor.submit(fetch_day, d): d for d in dates}
            for future in as_completed(futures):
                results.append(future.result())

        # Sort by date
        results.sort(key=lambda x: x['date'])

        total = sum(r['quantity'] for r in results)

        return Response({
            'data': results,
            'total': total,
            'count': len(results),
        })

    except ValueError:
        return Response(
            {'error': 'صيغة التاريخ غير صحيحة، استخدم YYYY-MM-DD', 'data': []},
            status=status.HTTP_400_BAD_REQUEST
        )
    except Exception as e:
        return Response(
            {'error': f'حدث خطأ: {str(e)}', 'data': []},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
