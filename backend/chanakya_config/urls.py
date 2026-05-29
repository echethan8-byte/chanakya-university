from django.contrib import admin
from django.urls import path, include
from django.views.generic.base import RedirectView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('portal.urls')),
    # Redirect root URL to the API root — frontend is served separately.
    path('', RedirectView.as_view(url='/api/', permanent=False)),
]
