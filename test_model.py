from services.model_service import predict_house_price

data = [8.32,41,6.98,1.02,322,2.55,37.88,-122.23]

result = predict_house_price(data)

print("Prediction:",result)