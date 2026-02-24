import { useState } from "react";
import { Card, Button } from "react-bootstrap";
export const ListadoTest = () => {
      
      <Card className="mb-4">
          <Card.Header className="d-flex align-items-center justify-content-between">
            <span>Locales</span>
            <Badge bg="secondary">{locales.length}</Badge>
          </Card.Header>

          <Card.Body>
            {locales.length === 0 && (
              <Alert variant="warning" className="mb-0">
                No hay locales para mostrar
              </Alert>
            )}

            <Row className="g-3">
              {locales.map((local) => (
                  <Col key={local.id} xs={12} sm={6} md={4}>
                  <Card
                    className="h-100 hover-card"
                    key={local.id}
                    onClick={() => console.log("Test")}
                  >
                    <div style={{ aspectRatio: "16 / 9", overflow: "hidden" }}>
                      <Card.Img
                        variant="top"
                        src={local.imagen}
                        alt={local.nombre}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>

                    <Card.Body className="d-flex flex-column">
                      <Card.Title className="mb-2">{local.nombre}</Card.Title>

                      <Card.Text className="text-muted mb-3">
                        {local.tipo} — {local.ubicacion}
                      </Card.Text>

                      <div className="mt-auto mb-2">
                        <Badge bg="secondary">{local.tipo}</Badge>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card.Body>
        </Card>

}

