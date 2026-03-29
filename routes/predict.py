from fastapi import APIRouter

from schemas.predict_schema import HouseData

from services.model_service import predict_house_price

from services.db_service import save_prediction

router = APIRouter()   # ← THIS WAS MISSING


@router.post("/predict")

def predict(data:HouseData):

    input_data = [

        data.MedInc,
        data.HouseAge,
        data.AveRooms,
        data.AveBedrms,
        data.Population,
        data.AveOccup,
        data.Latitude,
        data.Longitude

    ]

    result = predict_house_price(input_data)

    save_prediction(input_data,result)

    return {

        "prediction":result,

        "status":"stored"

    }