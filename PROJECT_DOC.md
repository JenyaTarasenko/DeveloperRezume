.env 

для фпи js и для паролей вытягиваем через библиотеку  pip install python-decouple  
в settings  для того чтобы приходила на почту 

# НУЖНО ПРОЙТИ ДВУСТОРОННЮЮ УУНТИФИКАЦИЮ ПОДВЯЗАТЬ ТЕЛЕФОН И СОЗДАТЬ ПАРОЛЬ


# перейти по ссылке и взять ключи должна быть настроена двойная аунтификация  https://myaccount.google.com/apppasswords

#  все файлы находятся в .env
EMAIL_HOST_USER = config("EMAIL_HOST_USER")
EMAIL_HOST_PASSWORD = config("EMAIL_HOST_PASSWORD")
EMAIL_HOST = config("EMAIL_HOST")
EMAIL_PORT = config("EMAIL_PORT", cast=int)
EMAIL_USE_TLS = config("EMAIL_USE_TLS", cast=bool)

в файле .env  без кавычек

#  Почтовый бэкенд 
# SHELL
# from django.conf import settings
# print(settings.EMAIL_HOST_USER)

EMAIL_BACKEND = "django.core.mail.backends.smtp.EmailBackend"

# SMTP сервер Gmail
EMAIL_HOST = smtp.gmail.com
EMAIL_PORT = 587
EMAIL_USE_TLS = True

# Учетные данные
EMAIL_HOST_USER = marswebstudio7@gmail.com  
# перейти по ссылке и взять ключи должна быть настроена двойная аунтификация  https://myaccount.google.com/apppasswords
EMAIL_HOST_PASSWORD = icwdpsmjsomaobhs  

# Адрес отправителя по умолчанию
DEFAULT_FROM_EMAIL = EMAIL_HOST_USER


АУНТИФИКАЦИЯ  ДЛЯ ОТЗЫВА 
# сначала идет аунтификация регистрация потом ->логин парол
pip install djoser djangorestframework     #####аунтификация 

settings
"
    'rest_framework.authtoken',  # для токенов
    'djoser',"

# далее

# аунтификация 
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.TokenAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticatedOrReadOnly',
    ],
}

DJOSER = {
    "LOGIN_FIELD": "username"
}


. Логика после регистрации и логина

Пользователь регистрируется через Register.jsx.

Пользователь логинится через Login.jsx и получает токен от Djoser (/api/auth/token/login/).

Токен передаётся в компонент ReviewForm через проп token.

Форма отправляет POST-запрос на /api/reviews/create/, Django автоматически привязывает отзыв к пользователю.


<!-- 
>> from rest_framework.authtoken.models import Token
>>> from django.contrib.auth.models import User
>>> user = User.objects.get(username="Hoo")
>>> token = Token.objects.get(user=user)
>>> print(token.key)
043ec2d669f2baa74a4cbcda03ade7953a57cb46
>>>  -->



#  Почтовый бэкенд 
# SHELL
# from django.conf import settings
# print(settings.EMAIL_HOST_USER)

EMAIL_BACKEND = "django.core.mail.backends.smtp.EmailBackend"

# SMTP сервер Gmail
EMAIL_HOST = smtp.gmail.com
EMAIL_PORT = 587
EMAIL_USE_TLS = True

# Учетные данные
EMAIL_HOST_USER = marswebstudio7@gmail.com  
# перейти по ссылке и взять ключи должна быть настроена двойная аунтификация  https://myaccount.google.com/apppasswords
EMAIL_HOST_PASSWORD = icwdpsmjsomaobhs  

# Адрес отправителя по умолчанию
DEFAULT_FROM_EMAIL = EMAIL_HOST_USER


############################ ключи #########################################

# обязательно убрать кавычки 
# >>> from decouple import config
# >>> SECRET_KEY = config("SECRET_KEY")
# >>> print(SECRET_KEY)
SECRET_KEY = django-insecure-l39ccv&1q&6p*!mju5%+a*be8wm%u^&h59t%69c1xaxd1w-y$m

#############################апи#########################################

VITE_API_URL=https://jenyatarasenko.pythonanywhere.com/api/


# VITE_API_URL=http://127.0.0.1:8001/api/

############################# апи #########################################
# from django.conf import settings
# print(settings.ALLOWED_HOSTS)
# print(settings.DEBUG)

DEBUG = False
ALLOWED_HOSTS = jenyatarasenko.pythonanywhere.com, https://jenyatarasenko.pythonanywhere.com
############################# апи #########################################

