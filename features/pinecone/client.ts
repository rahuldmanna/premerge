/**
 * Pinecone vector database client.
 *
 * Both PR review and repo sync store code as documents in Pinecone so we can
 * do semantic search at review time. PR diffs live in a per-PR namespace;
 * full repo code lives in a separate per-repo namespace (see `buildPrNamespace`
 * and `buildRepoNamespace`). The Documents API is used because the configured
 * Pinecone index has a document schema.
 */
import { Pinecone } from "@pinecone-database/pinecone";

const PINECONE_API_VERSION = "2026-07";
const DOCUMENT_UPSERT_BATCH_SIZE = 90;

export type PineconeDocument = {
  _id: string;
  chunk_text: string;
  filePath: string;
};

export type PineconeDocumentMatch = {
  chunk_text: string;
  filePath?: string;
};

let pinecone: Pinecone | null = null;
let indexHost: string | null = null;
let indexHostRequest: Promise<string> | null = null;

function getPineconeClient() {
  if (!pinecone) {
    pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY! });
  }

  return pinecone;
}

async function getPineconeIndexHost() {
  if (indexHost) {
    return indexHost;
  }

  if (!indexHostRequest) {
    indexHostRequest = getPineconeClient()
      .describeIndex(process.env.PINECONE_INDEX!)
      .then(({ host }) => {
        indexHost = host;
        return host;
      })
      .finally(() => {
        indexHostRequest = null;
      });
  }

  return indexHostRequest;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

async function requestPineconeDocuments(
  namespace: string,
  operation: "upsert" | "search",
  body: object
) {
  const host = await getPineconeIndexHost();
  const response = await fetch(
    `https://${host}/namespaces/${encodeURIComponent(namespace)}/documents/${operation}`,
    {
      method: "POST",
      headers: {
        "Api-Key": process.env.PINECONE_API_KEY!,
        "Content-Type": "application/json",
        "X-Pinecone-Api-Version": PINECONE_API_VERSION,
      },
      body: JSON.stringify(body),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(
      `Pinecone document ${operation} failed (${response.status}): ${error}`
    );
  }

  return response;
}

export async function upsertPineconeDocuments(
  namespace: string,
  documents: PineconeDocument[]
) {
  for (
    let start = 0;
    start < documents.length;
    start += DOCUMENT_UPSERT_BATCH_SIZE
  ) {
    const batch = documents.slice(start, start + DOCUMENT_UPSERT_BATCH_SIZE);
    await requestPineconeDocuments(namespace, "upsert", {
      documents: batch,
    });
  }
}

export async function searchPineconeDocuments(
  namespace: string,
  query: string,
  topK: number
): Promise<PineconeDocumentMatch[]> {
  const response = await requestPineconeDocuments(namespace, "search", {
    top_k: topK,
    score_by: [{ type: "embed", fields: ["chunk_text"], query }],
    include_fields: ["chunk_text", "filePath"],
  });
  const result: unknown = await response.json();

  if (!isRecord(result) || !Array.isArray(result.matches)) {
    throw new Error("Pinecone document search returned an invalid response.");
  }

  return result.matches.map((match): PineconeDocumentMatch => {
    if (!isRecord(match) || typeof match.chunk_text !== "string") {
      throw new Error(
        "Pinecone document search returned a match without chunk_text."
      );
    }

    if (match.filePath !== undefined && typeof match.filePath !== "string") {
      throw new Error(
        "Pinecone document search returned a match with an invalid file path."
      );
    }

    return {
      chunk_text: match.chunk_text,
      filePath: match.filePath,
    };
  });
}

/**
 * Returns the Pinecone index used for all code embeddings in this app.
 *
 * Namespaces partition data so PR chunks and repo chunks never collide.
 *
 * @returns Pinecone index handle for `PINECONE_INDEX`
 */
export function getPineconeIndex() {
  return getPineconeClient().index(process.env.PINECONE_INDEX!);
}
