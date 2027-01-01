window.EXPLORE_CHAPTERS = {
  "01": {
    "vi": "API Gateway & Microservices",
    "en": "API Gateway & Microservices"
  },
  "02": {
    "vi": "Container & Kubernetes",
    "en": "Containers & Orchestration"
  },
  "03": {
    "vi": "Hệ phân tán & Khả năng chịu lỗi",
    "en": "Distributed Systems & Resilience"
  }
};

window.EXPLORE_NODES = {
  "overview": {
    "id": "overview",
    "level": 1,
    "parent": null,
    "scene": "overview",
    "children": [
      "api-microservices",
      "containers-cloud",
      "distributed-storage"
    ],
    "rel": [],
    "chapters": [
      "01",
      "02",
      "03"
    ],
    "title": {
      "vi": "Bản đồ kiến trúc SOA & Cloud-Native",
      "en": "SOA & Cloud-Native Architecture Map"
    },
    "lead": {
      "vi": "Đi từ API Gateway, Microservices qua Container/Kubernetes tới đồng thuận Raft, Consistent Hashing và Circuit Breaker.",
      "en": "From API Gateways and Microservices through Containers/Kubernetes to Raft, Consistent Hashing, and Circuit Breakers."
    },
    "what": {
      "vi": "Kiến trúc hướng dịch vụ và điện toán đám mây tách hệ thống nguyên khối thành các dịch vụ độc lập, tự mở rộng và chịu lỗi.",
      "en": "SOA and cloud-native architectures split monoliths into independently scalable, resilient services."
    },
    "how": {
      "vi": "Độ sẵn sàng chuỗi dịch vụ phụ thuộc theo tích xác suất: $$A_\\text{total} = \\prod_{i=1}^k A_i,\\quad \\text{Replication} \\Rightarrow 1-(1-A)^r$$",
      "en": "Service availability multiplies in series and improves exponentially with replicas: $$A_\\text{total} = \\prod_{i=1}^k A_i,\\quad \\text{Replication} \\Rightarrow 1-(1-A)^r$$"
    },
    "why": {
      "vi": "Tiêu chuẩn công nghiệp để vận hành hệ thống web, SaaS và AI API quy mô toàn cầu.",
      "en": "Industry blueprint for running global-scale web, SaaS, and AI API platforms."
    },
    "specs": [
      [
        {
          "vi": "Giao tiếp",
          "en": "Communication"
        },
        "REST, gRPC, Kafka/Async Events"
      ],
      [
        {
          "vi": "Điều phối",
          "en": "Orchestration"
        },
        "Docker, Kubernetes, Service Mesh"
      ],
      [
        {
          "vi": "Độ tin cậy",
          "en": "Resilience"
        },
        "Rate Limit, Circuit Breaker, Raft"
      ]
    ],
    "fact": {
      "vi": "Bấm ↗ CS Visual Lab để thử trực quan Raft Consensus, Consistent Hashing, Rate Limiter và Circuit Breaker.",
      "en": "Click ↗ CS Visual Lab to explore Raft Consensus, Consistent Hashing, Rate Limiter, and Circuit Breaker."
    }
  },
  "api-microservices": {
    "id": "api-microservices",
    "level": 2,
    "parent": "overview",
    "scene": "api-microservices",
    "children": [],
    "rel": [
      "containers-cloud",
      "distributed-storage"
    ],
    "chapters": [
      "01"
    ],
    "title": {
      "vi": "API Gateway & Load Balancing",
      "en": "API Gateway & Load Balancing"
    },
    "lead": {
      "vi": "API Gateway là điểm vào duy nhất bảo vệ các dịch vụ nội bộ khỏi quá tải và lộ cấu trúc.",
      "en": "The API Gateway provides a single ingress protecting internal services from overload and exposure."
    },
    "what": {
      "vi": "Thực hiện TLS termination, xác thực, rate limiting, định tuyến và gộp phản hồi từ nhiều microservice.",
      "en": "Handles TLS termination, auth, rate limiting, routing, and response aggregation."
    },
    "how": {
      "vi": "Giới hạn tốc độ bằng Token Bucket giữ ổn định băng thông: $$b(t) = \\min(B,\\, b(t_0) + r(t-t_0))$$",
      "en": "Token Bucket bounds burst traffic cleanly: $$b(t) = \\min(B,\\, b(t_0) + r(t-t_0))$$"
    },
    "why": {
      "vi": "Ngăn sụp đổ dây chuyền (cascading failure) khi lượng truy cập tăng đột biến.",
      "en": "Prevents cascading failures during sudden traffic spikes."
    },
    "specs": [
      [
        {
          "vi": "Giao thức",
          "en": "Protocols"
        },
        "HTTP/2, gRPC (Protobuf), REST"
      ],
      [
        {
          "vi": "Cân bằng tải",
          "en": "Balancing"
        },
        "Round-robin, Least-conn, Consistent Hash"
      ]
    ],
    "fact": {
      "vi": "Rate Limiter và Circuit Breaker có mô phỏng trực tiếp ngay trong nút ↗ CS Visual Lab.",
      "en": "Both Rate Limiter and Circuit Breaker have live interactive labs in ↗ CS Visual Lab."
    }
  },
  "containers-cloud": {
    "id": "containers-cloud",
    "level": 2,
    "parent": "overview",
    "scene": "containers-cloud",
    "children": [],
    "rel": [
      "api-microservices",
      "distributed-storage"
    ],
    "chapters": [
      "02"
    ],
    "title": {
      "vi": "Container & Kubernetes",
      "en": "Containers & Orchestration"
    },
    "lead": {
      "vi": "Container đóng gói ứng dụng cùng thư viện chạy nhất quán từ laptop đến hàng trăm máy chủ cloud.",
      "en": "Containers bundle app code and dependencies to run identically from laptop to cloud clusters."
    },
    "what": {
      "vi": "Xây dựng trên Linux `namespaces` (cô lập góc nhìn) và `cgroups` (giới hạn CPU/RAM), sau đó Kubernetes tự điều phối và tự hồi phục.",
      "en": "Built on Linux `namespaces` and `cgroups`, orchestrated by Kubernetes reconciliation loops."
    },
    "how": {
      "vi": "Tự động mở rộng số bản sao theo tải mục tiêu: $$R_\\text{desired} = \\left\\lceil R_\\text{curr} \\cdot \\frac{\\text{metric}_\\text{curr}}{\\text{metric}_\\text{target}} \\right\\rceil$$",
      "en": "Horizontal Pod Autoscaler formula: $$R_\\text{desired} = \\left\\lceil R_\\text{curr} \\cdot \\frac{\\text{metric}_\\text{curr}}{\\text{metric}_\\text{target}} \\right\\rceil$$"
    },
    "why": {
      "vi": "Tối ưu chi phí phần cứng, hỗ trợ rolling update không gián đoạn (zero-downtime).",
      "en": "Maximizes hardware utilization and enables zero-downtime rolling updates."
    },
    "specs": [
      [
        {
          "vi": "Cô lập nhân",
          "en": "Kernel isolation"
        },
        "namespaces, cgroups, overlayfs"
      ],
      [
        {
          "vi": "Đơn vị nhỏ nhất",
          "en": "K8s unit"
        },
        "Pod (1+ shared-net containers)"
      ]
    ],
    "fact": {
      "vi": "Container không chạy hệ điều hành khách riêng như VM nên khởi động chỉ mất vài trăm mili-giây.",
      "en": "Containers share the host kernel instead of booting a guest OS, starting in milliseconds."
    }
  },
  "distributed-storage": {
    "id": "distributed-storage",
    "level": 2,
    "parent": "overview",
    "scene": "distributed-storage",
    "children": [],
    "rel": [
      "api-microservices",
      "containers-cloud"
    ],
    "chapters": [
      "03"
    ],
    "title": {
      "vi": "Đồng thuận, Sharding & Storage",
      "en": "Consensus, Sharding & Storage"
    },
    "lead": {
      "vi": "Giữ dữ liệu nhất quán và sẵn sàng khi mạng có thể trễ, mất gói hoặc máy chủ đột ngột chết.",
      "en": "Keeps data consistent and available despite network delays, packet loss, and node crashes."
    },
    "what": {
      "vi": "Raft đảm bảo các node đồng ý cùng một nhật ký lệnh; Consistent Hashing giảm di chuyển dữ liệu khi thêm/bớt node.",
      "en": "Raft keeps replicas in agreement on a replicated log; Consistent Hashing minimizes key remapping."
    },
    "how": {
      "vi": "Với $N = 2f + 1$ máy chủ, số phiếu đa số (quorum) là: $$Q = \\lfloor N/2 \\rfloor + 1$$",
      "en": "With $N = 2f + 1$ nodes, majority quorum size is: $$Q = \\lfloor N/2 \\rfloor + 1$$"
    },
    "why": {
      "vi": "Trái tim của etcd, CockroachDB, Kafka, Cassandra và DynamoDB.",
      "en": "Core machinery behind etcd, CockroachDB, Kafka, Cassandra, and DynamoDB."
    },
    "specs": [
      [
        {
          "vi": "Quorum Raft",
          "en": "Raft quorum"
        },
        "3 node chịu lỗi 1 · 5 node chịu lỗi 2"
      ],
      [
        {
          "vi": "Storage Engine",
          "en": "Storage engines"
        },
        "B+ Tree (read-opt) vs LSM (write-opt)"
      ]
    ],
    "fact": {
      "vi": "Consistent Hashing chỉ cần di chuyển trung bình $K/N$ khóa khi thêm hoặc bớt 1 server.",
      "en": "Consistent Hashing remaps only $K/N$ keys on average when adding or removing a node."
    }
  }
};
