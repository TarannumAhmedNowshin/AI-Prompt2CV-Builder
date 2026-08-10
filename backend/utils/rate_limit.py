"""Lightweight in-memory rate limiting for expensive endpoints.

Suitable for a single-process backend. For multi-worker/production use, back this
with a shared store such as Redis.
"""

import time
from collections import defaultdict, deque
from typing import Deque, Dict

from fastapi import HTTPException, status


class SlidingWindowRateLimiter:
    """Allows at most `max_requests` per `window_seconds` for a given key."""

    def __init__(self, max_requests: int, window_seconds: float):
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._hits: Dict[str, Deque[float]] = defaultdict(deque)

    def check(self, key: str) -> None:
        """Record a hit for `key`, or raise HTTP 429 if the limit is exceeded."""
        now = time.monotonic()
        cutoff = now - self.window_seconds
        hits = self._hits[key]

        while hits and hits[0] < cutoff:
            hits.popleft()

        if len(hits) >= self.max_requests:
            retry_after = int(self.window_seconds - (now - hits[0])) + 1
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Too many AI requests. Please wait a moment and try again.",
                headers={"Retry-After": str(retry_after)},
            )

        hits.append(now)


# Per-user limit for AI generation endpoints.
ai_rate_limiter = SlidingWindowRateLimiter(max_requests=10, window_seconds=60)
