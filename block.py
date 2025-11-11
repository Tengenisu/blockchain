import hashlib
import time

class Block:
    def __init__(self , index , data , previous_hash , nonce):
        self.index = index
        self.data = data
        self.previous_hash = previous_hash
        self.nonce = nonce
        self.timestamp = time.time()
        self.hash = self.compute_hash()
    def compute_hash(self):
        hashing_string = str(self.index) + str(self.data) + str(self.previous_hash) + str(self.nonce)
        return hashlib.sha256(hashing_string.encode()).hexdigest()

    def __str__(self):
        return "Index: {}, Data: {}, Previous Hash: {}, Hash: {}, Nonce: {}, Timestamp: {}".format(
            self.index,
            self.data,
            self.previous_hash,
            self.hash,
            self.nonce,
            time.strftime('%Y-%m-%d %H:%M:%S', time.localtime(float(self.timestamp)))
        )
