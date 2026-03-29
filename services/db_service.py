from database.connection import get_connection

def save_prediction(data,prediction):

    conn = get_connection()

    cursor = conn.cursor()

    query = """
    INSERT INTO predictions(

    MedInc,
    HouseAge,
    AveRooms,
    AveBedrms,
    Population,
    AveOccup,
    Latitude,
    Longitude,
    prediction

    )

    VALUES(%s,%s,%s,%s,%s,%s,%s,%s,%s)

    """

    values = (

        data[0],
        data[1],
        data[2],
        data[3],
        data[4],
        data[5],
        data[6],
        data[7],
        prediction

    )

    cursor.execute(query,values)

    conn.commit()

    cursor.close()

    conn.close()