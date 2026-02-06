import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
import os
from pathlib import Path
import uuid

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

tricks_data = [
    {
        "id": str(uuid.uuid4()),
        "name": "Ollie",
        "description": "El truco fundamental del skateboarding. Es la base para todos los demás trucos y consiste en saltar con la tabla sin usar las manos.",
        "difficulty": "Principiante",
        "styles": ["Street", "Flatground"],
        "steps": [
            "Coloca tu pie trasero en el tail y el delantero en el centro de la tabla",
            "Flexiona las rodillas para preparar el impulso",
            "Golpea el tail contra el suelo con fuerza mientras saltas",
            "Desliza el pie delantero hacia arriba para nivelar la tabla",
            "Aterriza con ambos pies sobre los tornillos"
        ],
        "video_url": "https://www.youtube.com/watch?v=QkeOAcj8Y5k",
        "image_url": "https://images.unsplash.com/photo-1547447134-cd3f5c716030?w=800&q=80"
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Kickflip",
        "description": "Un truco icónico donde la tabla gira 360° sobre su eje longitudinal. Requiere dominar el ollie primero.",
        "difficulty": "Intermedio",
        "styles": ["Street", "Flatground"],
        "steps": [
            "Posiciona tu pie delantero en diagonal cerca del borde",
            "Pie trasero en el pocket del tail",
            "Ejecuta un ollie normal",
            "Patea con el borde del pie delantero hacia el nose en diagonal",
            "Deja que la tabla complete el giro",
            "Atrápala con ambos pies y aterriza"
        ],
        "video_url": "https://www.youtube.com/watch?v=zF5jI_I5m-M",
        "image_url": "https://images.unsplash.com/photo-1564982752979-3f7bc974d29a?w=800&q=80"
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Heelflip",
        "description": "Similar al kickflip pero la tabla gira en dirección opuesta, usando el talón en lugar de los dedos.",
        "difficulty": "Intermedio",
        "styles": ["Street", "Flatground"],
        "steps": [
            "Coloca el pie delantero con los dedos colgando del borde",
            "Pie trasero en el tail centrado",
            "Pop como en un ollie",
            "Empuja hacia adelante con el talón del pie delantero",
            "Mantén el cuerpo centrado sobre la tabla",
            "Atrapa y aterriza"
        ],
        "video_url": "https://www.youtube.com/watch?v=XbQ9JXmBN2M",
        "image_url": "https://images.unsplash.com/photo-1590487041900-82f5eb9a4b7f?w=800&q=80"
    },
    {
        "id": str(uuid.uuid4()),
        "name": "50-50 Grind",
        "description": "Deslizarse sobre un rail o ledge con ambos trucks. Es el grind más básico y esencial.",
        "difficulty": "Intermedio",
        "styles": ["Street", "Rails/Ledges"],
        "steps": [
            "Acércate al rail con velocidad moderada",
            "Haz un ollie sobre el rail",
            "Aterriza con ambos trucks sobre el rail",
            "Mantén el peso centrado y las rodillas flexionadas",
            "Deslízate hasta el final",
            "Pop ligeramente para salir"
        ],
        "video_url": "https://www.youtube.com/watch?v=v4vXdU2gZd4",
        "image_url": "https://images.unsplash.com/photo-1564865878688-9a244444042a?w=800&q=80"
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Boardslide",
        "description": "Deslizarse de lado sobre un rail con la tabla perpendicular, usando la parte central.",
        "difficulty": "Avanzado",
        "styles": ["Street", "Rails/Ledges"],
        "steps": [
            "Aproximación en ángulo al rail",
            "Ollie girando 90 grados",
            "Aterriza con el centro de la tabla sobre el rail",
            "Mantén los hombros paralelos al rail",
            "Desliza con confianza",
            "Gira 90 grados de vuelta para salir"
        ],
        "video_url": "https://www.youtube.com/watch?v=T4z7hqN_c-I",
        "image_url": "https://images.unsplash.com/photo-1520198932069-d4a41de1b029?w=800&q=80"
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Rock to Fakie",
        "description": "Truco básico de rampa donde subes, tocas con los trucks delanteros arriba y vuelves hacia atrás.",
        "difficulty": "Principiante",
        "styles": ["Vert", "Rampas"],
        "steps": [
            "Sube la rampa con velocidad moderada",
            "Al llegar arriba, deja que los trucks delanteros pasen el coping",
            "Toca el nose en la plataforma",
            "Transfiere tu peso hacia atrás",
            "Deja que los trucks traseros caigan de vuelta a la rampa",
            "Baja en fakie (hacia atrás)"
        ],
        "video_url": "https://www.youtube.com/watch?v=8UPYN0YdLpE",
        "image_url": "https://images.unsplash.com/photo-1622398925373-3c8c8f8f2c62?w=800&q=80"
    },
    {
        "id": str(uuid.uuid4()),
        "name": "5-0 Grind",
        "description": "Grind usando solo el truck trasero, manteniendo el nose en el aire. Requiere buen balance.",
        "difficulty": "Avanzado",
        "styles": ["Street", "Rails/Ledges"],
        "steps": [
            "Ollie sobre el obstáculo",
            "Aterriza solo con el truck trasero",
            "Mantén el nose levantado presionando hacia atrás",
            "Equilibra tu peso sobre el truck trasero",
            "Desliza manteniendo el control",
            "Pop con el tail para salir"
        ],
        "video_url": "https://www.youtube.com/watch?v=T2X98CL6xNQ",
        "image_url": "https://images.unsplash.com/photo-1596364005652-6d1d29c6d348?w=800&q=80"
    },
    {
        "id": str(uuid.uuid4()),
        "name": "360 Flip",
        "description": "Combinación de kickflip y 360 shove-it. La tabla gira en dos ejes simultáneamente. Nivel experto.",
        "difficulty": "Experto",
        "styles": ["Street", "Flatground"],
        "steps": [
            "Posición similar al kickflip pero pie trasero más en el borde",
            "Pop con un scoop hacia atrás con el pie trasero",
            "Flick diagonal con el pie delantero",
            "Deja espacio para que la tabla rote 360°",
            "Mantén los ojos en la tabla durante todo el giro",
            "Atrapa ambos pies sobre los tornillos"
        ],
        "video_url": "https://www.youtube.com/watch?v=4wvJJP17xJ8",
        "image_url": "https://images.unsplash.com/photo-1587641220584-8b01eb7eef39?w=800&q=80"
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Manual",
        "description": "Mantener el equilibrio sobre las ruedas traseras mientras te mueves. Similar a un wheelie en bici.",
        "difficulty": "Principiante",
        "styles": ["Street", "Flatground"],
        "steps": [
            "Rueda con velocidad moderada",
            "Presiona el tail suavemente hacia abajo",
            "Levanta las ruedas delanteras",
            "Usa los brazos para mantener el balance",
            "Mantén las rodillas flexionadas",
            "Practica distancias cortas primero"
        ],
        "video_url": "https://www.youtube.com/watch?v=xzFBCh1j26I",
        "image_url": "https://images.unsplash.com/photo-1564982751318-5cc8a0cd3fcc?w=800&q=80"
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Frontside Air",
        "description": "Truco aéreo en rampa donde giras hacia adelante y agarras la tabla. Clásico del vert.",
        "difficulty": "Experto",
        "styles": ["Vert", "Rampas", "Park"],
        "steps": [
            "Sube la rampa con mucha velocidad",
            "Al llegar al coping, gira los hombros frontside",
            "Salta fuera de la rampa",
            "Agarra el borde de la tabla con la mano trasera",
            "Mantén la vista en el aterrizaje",
            "Suelta el grab y aterriza en la transición"
        ],
        "video_url": "https://www.youtube.com/watch?v=LH5FNPfMO0A",
        "image_url": "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=800&q=80"
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Pop Shove-it",
        "description": "La tabla gira 180° horizontalmente mientras haces un ollie. Más sencillo que el kickflip.",
        "difficulty": "Principiante",
        "styles": ["Street", "Flatground"],
        "steps": [
            "Pie trasero en el pocket del tail",
            "Pie delantero en posición de ollie",
            "Pop y empuja el tail hacia atrás con el borde del pie",
            "La tabla girará 180° debajo de ti",
            "Mantén el cuerpo quieto y centrado",
            "Atrapa y aterriza"
        ],
        "video_url": "https://www.youtube.com/watch?v=4J8T5xSKFhY",
        "image_url": "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&q=80"
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Nosegrind",
        "description": "Deslizarse sobre un obstáculo usando solo el truck delantero. Requiere control y balance.",
        "difficulty": "Avanzado",
        "styles": ["Street", "Rails/Ledges"],
        "steps": [
            "Aproximación recta al obstáculo",
            "Ollie alto sobre el rail",
            "Aterriza solo con el truck delantero",
            "Presiona hacia adelante para mantener el nose abajo",
            "Controla con las rodillas y caderas",
            "Levanta el nose para salir"
        ],
        "video_url": "https://www.youtube.com/watch?v=hjrkzPEflrA",
        "image_url": "https://images.unsplash.com/photo-1581888227599-779811939961?w=800&q=80"
    }
]

async def seed_database():
    try:
        # Clear existing tricks
        await db.tricks.delete_many({})
        print("✓ Limpiando datos existentes...")
        
        # Insert new tricks
        await db.tricks.insert_many(tricks_data)
        print(f"✓ {len(tricks_data)} trucos insertados exitosamente")
        
        # Create indexes
        await db.tricks.create_index("difficulty")
        await db.tricks.create_index("styles")
        await db.users.create_index("email", unique=True)
        print("✓ Índices creados")
        
        print("\n🎉 Base de datos poblada correctamente!")
        
    except Exception as e:
        print(f"❌ Error: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
