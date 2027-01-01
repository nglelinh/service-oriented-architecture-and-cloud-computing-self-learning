window.EXPLORE_SCENES = {};
(function () {
  const K = window.ExploreKit;

  window.EXPLORE_SCENES["overview"] = function (ctx) {
    const svg = ctx.svg, L = ctx.lang, go = ctx.go;
    K.initStage(svg);
    K.header(svg, L === "en" ? "SOA & Cloud-Native \u2014 Distributed Architecture" : "SOA & Cloud-Native \u2014 Ki\u1ebfn tr\u00fac H\u1ec7 th\u1ed1ng Ph\u00e2n t\u00e1n", L === "en" ? "Select an architecture layer (\u2197) to inspect request flow and resilience" : "Ch\u1ecdn m\u1ed9t t\u1ea7ng ki\u1ebfn tr\u00fac (\u2197) \u0111\u1ec3 xem chi ti\u1ebft lu\u1ed3ng request v\u00e0 ch\u1ecbu l\u1ed7i");
    const c1 = K.card(svg, 42, 102, 274, 466, {
      accent: "#10b981",
      badge: L === "en" ? "LAYER 1 \u00b7 SERVICES" : "T\u1ea6NG 1 \u00b7 D\u1ecaCH V\u1ee4",
      title: L === "en" ? "API Gateway & Load Balancing" : "API Gateway & Load Balancing",
      sub: "REST \u00b7 gRPC \u00b7 Rate Limit",
      formula: "Client \u2192 GW \u2192 LB \u2192 Services",
      targetId: "api-microservices", go: go
    });
    K.block(svg, "api-gateway", 66, 212, 104, 92, { label: "API Gateway", targetId: "api-microservices", go: go });
    K.block(svg, "load-balancer", 188, 212, 104, 92, { label: "Load Balancer", targetId: "api-microservices", go: go });
    K.block(svg, "message-queue", 94, 344, 170, 108, { label: "REST / gRPC", targetId: "api-microservices", go: go });
    K.mathPill(svg, 179, 498, 224, "Token Bucket / L7 Routing", { accent: "#10b981" });
    const c2 = K.card(svg, 343, 102, 274, 466, {
      accent: "#2563eb",
      badge: L === "en" ? "LAYER 2 \u00b7 CLOUD" : "T\u1ea6NG 2 \u00b7 CLOUD",
      title: L === "en" ? "Containers & Orchestration" : "Container & Kubernetes",
      sub: "Namespaces \u00b7 cgroups \u00b7 Pods",
      formula: "Deployment \u2192 ReplicaSet \u2192 Pods",
      targetId: "containers-cloud", go: go
    });
    K.block(svg, "container-pod", 367, 212, 104, 92, { label: "Pod / Container", targetId: "containers-cloud", go: go });
    K.block(svg, "cluster-rack", 489, 212, 104, 92, { label: "Worker Node", targetId: "containers-cloud", go: go });
    K.block(svg, "cloud-network", 395, 344, 170, 108, { label: "Cloud Mesh", targetId: "containers-cloud", go: go });
    K.mathPill(svg, 480, 498, 224, "Declarative desired state", { accent: "#2563eb" });
    const c3 = K.card(svg, 644, 102, 274, 466, {
      accent: "#7c3aed",
      badge: L === "en" ? "LAYER 3 \u00b7 DISTRIBUTED" : "T\u1ea6NG 3 \u00b7 PH\u00c2N T\u00c1N",
      title: L === "en" ? "Consensus, Sharding & Storage" : "\u0110\u1ed3ng thu\u1eadn, Sharding & Storage",
      sub: "Raft \u00b7 Consistent Hash \u00b7 LSM",
      formula: "Q = \u230aN/2\u230b + 1",
      targetId: "distributed-storage", go: go
    });
    K.block(svg, "database", 668, 212, 104, 92, { label: "Storage Engine", targetId: "distributed-storage", go: go });
    K.block(svg, "graph-network", 790, 212, 104, 92, { label: "Raft Quorum", targetId: "distributed-storage", go: go });
    K.block(svg, "hash-table", 696, 344, 170, 108, { label: "Hash Ring", targetId: "distributed-storage", go: go });
    K.mathPill(svg, 781, 498, 224, "CAP: Partition \u2192 C or A", { accent: "#7c3aed" });
    K.connector(svg, [[316, 330], [343, 330]], { arrow: true, flow: true, color: "#10b981" });
    K.connector(svg, [[617, 330], [644, 330]], { arrow: true, flow: true, color: "#2563eb" });
    const steps = [
      {
            "ch": "01",
            "title": {
                  "vi": "Edge & API Gateway",
                  "en": "Edge & API Gateway"
            },
            "desc": {
                  "vi": "Cân bằng tải, xác thực, giới hạn lưu lượng trước khi vào microservice.",
                  "en": "Load balances, authenticates, and rate-limits incoming traffic."
            }
      },
      {
            "ch": "02",
            "title": {
                  "vi": "Containers & Pods",
                  "en": "Containers & Pods"
            },
            "desc": {
                  "vi": "Đóng gói dịch vụ cô lập và tự động scale ngang trên cụm node.",
                  "en": "Packages isolated services with horizontal autoscaling across nodes."
            }
      },
      {
            "ch": "03",
            "title": {
                  "vi": "Phân tán & Lưu trữ",
                  "en": "Distributed & Storage"
            },
            "desc": {
                  "vi": "Dùng Raft, Consistent Hashing và Circuit Breaker giữ hệ thống luôn sống.",
                  "en": "Applies Raft, Consistent Hashing, and Circuit Breakers for availability."
            }
      }
];
    const groups = [c1, c2, c3];
    return K.stepController(ctx, steps, function (i) { K.highlightGroup(groups, i); });
  };

  window.EXPLORE_SCENES["api-microservices"] = function (ctx) {
    const svg = ctx.svg, L = ctx.lang, go = ctx.go;
    K.initStage(svg);
    K.header(svg, L === "en" ? "API Gateway & Load Balancing" : "API Gateway & Load Balancing", L === "en" ? "Routing, JWT auth, and ingress traffic shaping" : "\u0110\u1ecbnh tuy\u1ebfn, x\u00e1c th\u1ef1c JWT v\u00e0 ki\u1ec3m so\u00e1t l\u01b0u l\u01b0\u1ee3ng \u0111\u1ea7u v\u00e0o");
    const s1 = K.card(svg, 48, 134, 248, 360, {
      accent: "#10b981",
      badge: "STEP 01",
      title: L === "en" ? "API Gateway" : "API Gateway",
      sub: "Auth & Rate Limit",
      formula: "Token Bucket"
    });
    K.block(svg, "api-gateway", 102, 256, 140, 118, { label: "Gateway" });
    K.mathPill(svg, 172, 428, 208, "TLS + JWT + Limit", { accent: "#10b981" });
    const s2 = K.card(svg, 356, 134, 248, 360, {
      accent: "#2563eb",
      badge: "STEP 02",
      title: L === "en" ? "Load Balancer" : "Load Balancer",
      sub: "Ph\u00e2n t\u1ea3i L4/L7",
      formula: "Hash / Least-Conn"
    });
    K.block(svg, "load-balancer", 410, 256, 140, 118, { label: "LB" });
    K.mathPill(svg, 480, 428, 208, "Health checks", { accent: "#2563eb" });
    const s3 = K.card(svg, 664, 134, 248, 360, {
      accent: "#7c3aed",
      badge: "STEP 03",
      title: L === "en" ? "Microservices" : "Microservices",
      sub: "gRPC / REST",
      formula: "Circuit Breaker"
    });
    K.block(svg, "message-queue", 718, 256, 140, 118, { label: "Services" });
    K.mathPill(svg, 788, 428, 208, "Timeouts & retry", { accent: "#7c3aed" });
    K.connector(svg, [[296, 314], [356, 314]], { arrow: true, flow: true, color: "#10b981" });
    K.connector(svg, [[604, 314], [664, 314]], { arrow: true, flow: true, color: "#2563eb" });
    K.mathPill(svg, 480, 540, 560, "4-9s uptime = max 52.6 min downtime/year", { accent: "#10b981" });
    const steps = [
      {
            "ch": "01",
            "title": {
                  "vi": "Cửa ngõ",
                  "en": "Ingress"
            },
            "desc": {
                  "vi": "Kiểm tra danh tính và hạn ngạch request ngay tại biên.",
                  "en": "Authenticates and enforces per-client quotas at the edge."
            }
      },
      {
            "ch": "01",
            "title": {
                  "vi": "Phân tải",
                  "en": "Load Balance"
            },
            "desc": {
                  "vi": "Chuyển tiếp lưu lượng tới các instance khỏe mạnh nhất.",
                  "en": "Routes traffic to healthy backend instances evenly."
            }
      },
      {
            "ch": "01",
            "title": {
                  "vi": "Chống sập dây chuyền",
                  "en": "Fault Isolation"
            },
            "desc": {
                  "vi": "Ngắt mạch (Circuit Breaker) khi downstream phản hồi lỗi liên tục.",
                  "en": "Trips Circuit Breakers when a downstream service degrades."
            }
      }
];
    const groups = [s1, s2, s3];
    return K.stepController(ctx, steps, function (i) { K.highlightGroup(groups, i); });
  };

  window.EXPLORE_SCENES["containers-cloud"] = function (ctx) {
    const svg = ctx.svg, L = ctx.lang, go = ctx.go;
    K.initStage(svg);
    K.header(svg, L === "en" ? "Containers & Orchestration" : "Container & Kubernetes", L === "en" ? "Kernel-level isolation and declarative cluster orchestration" : "C\u00f4 l\u1eadp ti\u1ebfn tr\u00ecnh b\u1eb1ng Linux kernel v\u00e0 \u0111i\u1ec1u ph\u1ed1i t\u1ef1 \u0111\u1ed9ng tr\u00ean c\u1ee5m");
    const s1 = K.card(svg, 48, 134, 248, 360, {
      accent: "#10b981",
      badge: "STEP 01",
      title: L === "en" ? "Container" : "Container Image",
      sub: "namespaces + cgroups",
      formula: "Layered overlayfs"
    });
    K.block(svg, "container-pod", 102, 256, 140, 118, { label: "Container" });
    K.mathPill(svg, 172, 428, 208, "CPU/RAM quotas", { accent: "#10b981" });
    const s2 = K.card(svg, 356, 134, 248, 360, {
      accent: "#2563eb",
      badge: "STEP 02",
      title: L === "en" ? "Worker Node" : "Worker Node",
      sub: "kubelet + runtime",
      formula: "Schedule Pod"
    });
    K.block(svg, "cluster-rack", 410, 256, 140, 118, { label: "Cluster Node" });
    K.mathPill(svg, 480, 428, 208, "Self-healing", { accent: "#2563eb" });
    const s3 = K.card(svg, 664, 134, 248, 360, {
      accent: "#7c3aed",
      badge: "STEP 03",
      title: L === "en" ? "Service Mesh" : "Service Mesh",
      sub: "mTLS & Telemetry",
      formula: "Sidecar proxy"
    });
    K.block(svg, "cloud-network", 718, 256, 140, 118, { label: "Mesh" });
    K.mathPill(svg, 788, 428, 208, "Observability", { accent: "#7c3aed" });
    K.connector(svg, [[296, 314], [356, 314]], { arrow: true, flow: true, color: "#10b981" });
    K.connector(svg, [[604, 314], [664, 314]], { arrow: true, flow: true, color: "#2563eb" });
    K.mathPill(svg, 480, 540, 560, "Reconcile loop: actual state \u2192 desired state", { accent: "#2563eb" });
    const steps = [
      {
            "ch": "02",
            "title": {
                  "vi": "Đóng gói",
                  "en": "Packaging"
            },
            "desc": {
                  "vi": "Image bất biến giúp loại bỏ lỗi khác biệt môi trường dev/prod.",
                  "en": "Immutable images eliminate dev/prod environment drift."
            }
      },
      {
            "ch": "02",
            "title": {
                  "vi": "Điều phối",
                  "en": "Scheduling"
            },
            "desc": {
                  "vi": "Kubernetes đặt Pod lên node còn dư tài nguyên và tự khởi động lại khi lỗi.",
                  "en": "Kubernetes places Pods onto healthy nodes and restarts failures."
            }
      },
      {
            "ch": "02",
            "title": {
                  "vi": "Quan sát & Bảo mật",
                  "en": "Mesh & Security"
            },
            "desc": {
                  "vi": "mTLS tự động mã hóa lưu lượng giữa các dịch vụ trong cụm.",
                  "en": "mTLS encrypts service-to-service traffic automatically."
            }
      }
];
    const groups = [s1, s2, s3];
    return K.stepController(ctx, steps, function (i) { K.highlightGroup(groups, i); });
  };

  window.EXPLORE_SCENES["distributed-storage"] = function (ctx) {
    const svg = ctx.svg, L = ctx.lang, go = ctx.go;
    K.initStage(svg);
    K.header(svg, L === "en" ? "Consensus, Sharding & Storage" : "\u0110\u1ed3ng thu\u1eadn, Sharding & Storage", L === "en" ? "Raft consensus quorum, consistent hashing, and LSM/B+ tree engines" : "Quorum \u0111\u1ed3ng thu\u1eadn Raft, ph\u00e2n m\u1ea3nh d\u1eef li\u1ec7u v\u00e0 c\u1ea5u tr\u00fac LSM/B+ Tree");
    const s1 = K.card(svg, 48, 134, 248, 360, {
      accent: "#10b981",
      badge: "STEP 01",
      title: L === "en" ? "Hash Ring" : "Consistent Hash",
      sub: "Ph\u00e2n m\u1ea3nh \u0111\u1ec1u",
      formula: "K/N keys moved"
    });
    K.block(svg, "hash-table", 102, 256, 140, 118, { label: "Sharding" });
    K.mathPill(svg, 172, 428, 208, "Virtual nodes", { accent: "#10b981" });
    const s2 = K.card(svg, 356, 134, 248, 360, {
      accent: "#2563eb",
      badge: "STEP 02",
      title: L === "en" ? "Raft Consensus" : "\u0110\u1ed3ng thu\u1eadn Raft",
      sub: "Leader & Log",
      formula: "2f+1 quorum"
    });
    K.block(svg, "graph-network", 410, 256, 140, 118, { label: "Raft" });
    K.mathPill(svg, 480, 428, 208, "Replicated log", { accent: "#2563eb" });
    const s3 = K.card(svg, 664, 134, 248, 360, {
      accent: "#7c3aed",
      badge: "STEP 03",
      title: L === "en" ? "Storage Engine" : "B+ / LSM Storage",
      sub: "WAL + Index",
      formula: "O(log N)"
    });
    K.block(svg, "database", 718, 256, 140, 118, { label: "B+ / LSM" });
    K.mathPill(svg, 788, 428, 208, "Durability", { accent: "#7c3aed" });
    K.connector(svg, [[296, 314], [356, 314]], { arrow: true, flow: true, color: "#10b981" });
    K.connector(svg, [[604, 314], [664, 314]], { arrow: true, flow: true, color: "#2563eb" });
    K.mathPill(svg, 480, 540, 560, "2f + 1 nodes tolerate f crash failures", { accent: "#7c3aed" });
    const steps = [
      {
            "ch": "03",
            "title": {
                  "vi": "Phân mảnh",
                  "en": "Sharding"
            },
            "desc": {
                  "vi": "Vòng băm nhất quán phân phối khóa đều qua các node với virtual nodes.",
                  "en": "Hash ring balances keys evenly across nodes via virtual nodes."
            }
      },
      {
            "ch": "03",
            "title": {
                  "vi": "Đồng thuận",
                  "en": "Consensus"
            },
            "desc": {
                  "vi": "Leader thu thập quorum trước khi commit ghi để không bao giờ mất dữ liệu.",
                  "en": "Leader requires majority quorum before committing writes."
            }
      },
      {
            "ch": "03",
            "title": {
                  "vi": "Lưu trữ bền vững",
                  "en": "Durable Storage"
            },
            "desc": {
                  "vi": "Ghi trước vào WAL rồi lập chỉ mục bằng B+ Tree hoặc LSM Tree.",
                  "en": "Persists via WAL before indexing with B+ Tree or LSM Tree."
            }
      }
];
    const groups = [s1, s2, s3];
    return K.stepController(ctx, steps, function (i) { K.highlightGroup(groups, i); });
  };

  window.CourseExplorer.init({
    storageKey: "soa-explore-lang",
    brand: { vi: "Kh\u00e1m ph\u00e1 SOA & Cloud", en: "SOA & Cloud Explorer" },
    docTitle: { vi: "Kh\u00e1m ph\u00e1 SOA & Cloud Computing \u2014 Interactive Explorer", en: "SOA & Cloud Computing Explorer \u2014 Interactive Concept Map" },
    rootId: "overview"
  });
})();
