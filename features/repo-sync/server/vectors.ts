/**
 * Pinecone document operations for repository codebase sync.
 *
 * Unlike PR review vectors (one namespace per PR), repo sync uses a single
 * long-lived namespace per repository (`buildRepoNamespace`). Re-syncs delete
 * the old namespace first so stale files do not pollute search results.
 */
import type { CodeChunk } from "@/features/reviews/types/review";
import {
  getPineconeIndex,
  upsertPineconeDocuments,
} from "@/features/pinecone/client";

/**
 * Removes all vectors in a repo's codebase namespace.
 *
 * Called before a re-sync so embeddings always match the latest tree snapshot.
 *
 * @param namespace - Repo namespace from `buildRepoNamespace`
 * @returns Resolves when Pinecone deletes the namespace
 */
export async function deleteRepoNamespace(namespace: string) {
  const index = getPineconeIndex();
  await index.deleteNamespace(namespace);
}

/**
 * Upserts repo code chunks in batches to respect Pinecone document limits.
 *
 * Large repos may produce hundreds of chunks; batching keeps each request
 * within the document API limit.
 *
 * @param namespace - Repo namespace from `buildRepoNamespace`
 * @param chunks - Output of `chunkRepoFiles`
 * @returns Resolves when all batches are upserted
 */
export async function saveRepoChunks(namespace: string, chunks: CodeChunk[]) {
  const documents = chunks.map((chunk) => ({
    _id: chunk.id,
    chunk_text: chunk.text,
    filePath: chunk.filePath,
  }));

  await upsertPineconeDocuments(namespace, documents);
}
