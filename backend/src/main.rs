mod content;

use std::{net::SocketAddr, sync::Arc};

use axum::{
    extract::{Path, State},
    http::StatusCode,
    response::IntoResponse,
    routing::get,
    Json, Router,
};
use serde::Serialize;
use tower_http::{
    cors::CorsLayer,
    services::{ServeDir, ServeFile},
    trace::TraceLayer,
};

type AppState = Arc<content::Portal>;

#[derive(Serialize)]
struct Health {
    status: &'static str,
    version: &'static str,
}

async fn health() -> Json<Health> {
    Json(Health { status: "ok", version: env!("CARGO_PKG_VERSION") })
}

async fn portal(State(s): State<AppState>) -> Json<content::Portal> {
    Json((*s).clone())
}

async fn case_study(State(s): State<AppState>, Path(id): Path<String>) -> impl IntoResponse {
    match s.case_studies.iter().find(|c| c.id == id) {
        Some(c) => Ok(Json(c.clone())),
        None => Err((StatusCode::NOT_FOUND, format!("no case study '{id}'"))),
    }
}

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt()
        .with_env_filter(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "info,tower_http=info".into()),
        )
        .init();

    let state: AppState = Arc::new(content::portal());

    // Built React app (frontend/dist). Unknown paths fall back to index.html.
    let dist = std::env::var("FRONTEND_DIST").unwrap_or_else(|_| "../frontend/dist".into());
    let static_files =
        ServeDir::new(&dist).fallback(ServeFile::new(format!("{dist}/index.html")));

    let api = Router::new()
        .route("/health", get(health))
        .route("/portal", get(portal))
        .route("/case-studies/{id}", get(case_study));

    let app = Router::new()
        .nest("/api", api)
        .fallback_service(static_files)
        .with_state(state)
        .layer(CorsLayer::permissive())
        .layer(TraceLayer::new_for_http());

    let port: u16 = std::env::var("PORT").ok().and_then(|p| p.parse().ok()).unwrap_or(3000);
    let addr = SocketAddr::from(([127, 0, 0, 1], port));
    tracing::info!("Rust AI portal listening on http://{addr}");
    let listener = tokio::net::TcpListener::bind(addr).await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
