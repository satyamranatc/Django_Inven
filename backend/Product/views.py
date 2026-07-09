from rest_framework.decorators import api_view
from rest_framework.response import Response

allData = []


@api_view(['GET'])
def showAll(request):
    return Response("Hello")


@api_view(['POST'])
def addProduct(request):
    return Response("Hello")