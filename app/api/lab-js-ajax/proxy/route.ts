import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const url = searchParams.get("url");

  if (!url) {
    return new NextResponse("Falta el parámetro 'url'", { status: 400 });
  }

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; Lab-JS-AJAX-Proxy/1.0)",
      },
    });

    const contentType = response.headers.get("content-type") || "text/plain";
    const body = await response.text();

    const headers = new Headers();
    headers.set("Content-Type", contentType);

    const relevantHeaders = [
      "content-type",
      "content-length",
      "cache-control",
      "etag",
      "last-modified",
    ];

    relevantHeaders.forEach((header) => {
      const value = response.headers.get(header);
      if (value) {
        headers.set(header, value);
      }
    });

    return new NextResponse(body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Error desconocido";
    return new NextResponse(`Error al realizar la petición: ${errorMessage}`, {
      status: 500,
    });
  }
}
