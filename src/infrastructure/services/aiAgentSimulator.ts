import { AIAgentResponse } from "@/domain/types";

export const PRESET_AGENT_PROMPTS = [
  {
    id: "fintech-architecture",
    label: "Fintech High-Concurrency Architecture Blueprint",
    query: "Design a sub-15ms AI fraud detection architecture capable of handling 50,000 TPS with SOC2 and PCI-DSS compliance.",
  },
  {
    id: "rag-document-pipeline",
    label: "Enterprise RAG & Document Search Pipeline",
    query: "How should we structure an enterprise vector search system for 10 million PDF documents with HIPAA data isolation?",
  },
  {
    id: "multi-agent-workflow",
    label: "Autonomous Multi-Agent ERP Integration",
    query: "Outline a multi-agent swarm strategy for automating invoice processing across legacy SAP and Salesforce platforms.",
  },
  {
    id: "cloud-disaster-recovery",
    label: "Multi-Region Kubernetes Zero-Downtime Blueprint",
    query: "What is AXIVARE's recommended Terraform and ArgoCD strategy for active-active multi-region failover?",
  },
];

export function generateSimulatedAgentResponse(userQuery: string): AIAgentResponse {
  const queryLower = userQuery.toLowerCase();
  
  if (queryLower.includes("fraud") || queryLower.includes("fintech") || queryLower.includes("tps")) {
    return {
      query: userQuery,
      timestamp: new Date().toISOString(),
      thinkingProcess: [
        "Analyzing target throughput (50,000 TPS) and SLA constraints (P99 < 15ms)...",
        "Evaluating model compression: Selecting 8-bit quantized PyTorch neural net served via NVIDIA Triton...",
        "Structuring event stream: Apache Kafka multi-broker cluster with Redis Enterprise feature store...",
        "Enforcing security controls: PCI-DSS tokenize-at-edge gateway with HashiCorp Vault secrets...",
      ],
      summary: "AXIVARE recommends an asynchronous event-driven microservices architecture decoupling real-time transaction ingestion from model inference. By utilizing Triton C++ model serving and in-memory Redis feature stores, P99 latency stays strictly under 12ms.",
      suggestedArchitecture: {
        frontend: "Next.js 14 Real-Time Risk Dashboard (WebSockets)",
        backend: "Golang Microservices (gRPC & Protobuf)",
        aiEngine: "PyTorch 2.2 Quantized C++ Triton Inference Pipeline",
        database: "CockroachDB Multi-Region Distributed SQL + Redis Cluster",
        infrastructure: "AWS EKS Kubernetes with Terraform & Istio mTLS Mesh",
      },
      codeSnippet: {
        language: "go",
        code: `// High-Velocity Transaction Risk Pipeline Gateway
package main

import (
    "context"
    "github.com/axivare/engine/risk"
    "github.com/axivare/engine/telemetry"
)

func ProcessTransaction(ctx context.Context, tx *risk.Transaction) (*risk.Decision, error) {
    // 1. Fetch feature vector in <2ms from Redis
    features := risk.FetchFeatureStore(ctx, tx.AccountID)
    
    // 2. Execute Async Triton gRPC Model Inference (<8ms)
    prediction, err := risk.TritonClient.Predict(ctx, features)
    if err != nil {
        return risk.FallbackRuleEngine(tx), nil
    }
    
    return &risk.Decision{
        IsFraudulent: prediction.Score > 0.85,
        Confidence:   prediction.Confidence,
        LatencyMs:    telemetry.ElapsedMs(ctx),
    }, nil
}`,
      },
      securityConsiderations: [
        "End-to-end payload encryption using AES-GCM-256 at the edge proxy",
        "Zero persistent storage of raw credit card tokens (PCI-DSS Scope Minimization)",
        "Immutable, tamper-evident audit logs written to Write-Once-Read-Many (WORM) storage",
      ],
    };
  }

  if (queryLower.includes("rag") || queryLower.includes("vector") || queryLower.includes("pdf") || queryLower.includes("hipaa")) {
    return {
      query: userQuery,
      timestamp: new Date().toISOString(),
      thinkingProcess: [
        "Calculating vector indexing scale: 10M documents ≈ 400M text chunks...",
        "Selecting vector index strategy: HNSW with 8-bit Scalar Quantization in Qdrant...",
        "Configuring HIPAA boundary: On-premise or AWS Nitro Enclave isolation with KMS key rotation...",
        "Designing hybrid retrieval: Dense vector embeddings + Sparse BM25 lexical re-ranking...",
      ],
      summary: "For 10M+ documents under HIPAA constraints, AXIVARE deploys a Hybrid Retrieval RAG Architecture. We utilize Qdrant with HNSW vector indexing for sub-10ms semantic retrieval, combined with Cohere Rerank for 99.4% precision.",
      suggestedArchitecture: {
        frontend: "Next.js Enterprise Search Portal with Citation Highlighting",
        backend: "Python FastAPI Asynchronous Workers",
        aiEngine: "Llama-3 70B Fine-Tuned (Local Inference via vLLM)",
        database: "Qdrant Vector Cluster + PostgreSQL (Metadata Store)",
        infrastructure: "AWS Dedicated KMS Enclave with Zero Public Egress",
      },
      codeSnippet: {
        language: "python",
        code: `# Enterprise Hybrid RAG Retriever with Cohere Reranking
from qdrant_client import AsyncQdrantClient
from axivare.ai.reranker import CohereReranker

async def hybrid_document_search(query: str, tenant_id: str, top_k: int = 5):
    # 1. Fetch Vector & Lexical Candidate Results
    dense_results = await qdrant.search_vector(query, tenant_id, limit=20)
    
    # 2. Apply Cohere Re-Ranking for Precision
    reranked = CohereReranker.rank(
        query=query, 
        documents=dense_results, 
        top_n=top_k
    )
    return reranked`,
      },
      securityConsiderations: [
        "Dedicated tenant isolation namespaces in Qdrant vector database",
        "Automatic PII (Personally Identifiable Information) masking prior to embedding generation",
        "HIPAA Business Associate Agreement (BAA) architectural enforcement",
      ],
    };
  }

  // Default General AI Blueprint
  return {
    query: userQuery,
    timestamp: new Date().toISOString(),
    thinkingProcess: [
      "Deconstructing user query and identifying core functional requirements...",
      "Evaluating technology stack for maximum scalability and low technical debt...",
      "Establishing clean architecture boundaries (Domain, Service, Data, API layers)...",
      "Formulating production deployment blueprint with continuous observability...",
    ],
    summary: `AXIVARE's enterprise software solution for "${userQuery}" is engineered on Clean Architecture principles. It features modular microservices, state-of-the-art AI capabilities, and zero-trust cloud infrastructure designed to scale effortlessly.`,
    suggestedArchitecture: {
      frontend: "Next.js App Router (React, TypeScript, Tailwind CSS)",
      backend: "Golang / Node.js Microservices Layer",
      aiEngine: "PyTorch / LangGraph Agentic Pipeline",
      database: "PostgreSQL + Redis Enterprise Cache",
      infrastructure: "Multi-Region Kubernetes (AWS / GCP)",
    },
    codeSnippet: {
      language: "typescript",
      code: `// AXIVARE Clean Architecture Service Layer Interface
export interface AxivareEnterpriseEngine<TRequest, TResponse> {
  validatePayload(req: TRequest): Promise<boolean>;
  executeBusinessLogic(req: TRequest): Promise<TResponse>;
  auditLog(action: string, metadata: Record<string, unknown>): void;
}`,
    },
    securityConsiderations: [
      "Strict Role-Based Access Control (RBAC) & OAuth2 / OpenID Connect",
      "Automated vulnerability scanning in CI/CD pipeline",
      "Sub-second SLA monitoring and automated self-healing clusters",
    ],
  };
}
