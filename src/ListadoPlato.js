import React from 'react'

export default function ListadoPlato() {
  return (
    <Card>
          <Card.Header className="d-flex align-items-center justify-content-between">
            <span>Platos</span>
            <Badge bg="success">{platos.length}</Badge>
          </Card.Header>

          <Card.Body>
            {platos.length === 0 && (
              <Alert variant="warning" className="mb-0">
                No hay platos para mostrar
              </Alert>
            )}

            <Row className="g-3">
              {platos.map((plato) => (
               <Col key={plato.id} xs={12} sm={6} md={4}>
                  <Card className="h-100">
                    <div style={{ aspectRatio: "16 / 9", overflow: "hidden" }}>
                      <Card.Img
                        variant="top"
                        src={plato.imagen}
                        alt={plato.nombre}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>

                    <Card.Body className="d-flex flex-column">
                      <Card.Title className="mb-2">{plato.nombre}</Card.Title>

                      <Card.Text className="text-muted mb-3">
                        {plato.localNombre}
                      </Card.Text>

                      <div className="mt-auto mb-2 d-flex align-items-center justify-content-between">
                        <Badge bg="success">${plato.precio}</Badge>
                        <span className="text-muted" style={{ fontSize: 13 }}>
                          Plato
                        </span>
                      </div>

                      <Button onClick={() => console.log("Test")}>
                        Ver detalles
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card.Body>
        </Card>
  )
}
