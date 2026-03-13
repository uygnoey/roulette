import { IPhysics } from './IPhysics';
import { StageDef } from './data/maps';
import Box2DFactory from 'box2d-wasm';
import { MapEntity, MapEntityState } from './types/MapEntity.type';

export class Box2dPhysics implements IPhysics {
  private Box2D!: typeof Box2D & EmscriptenModule;
  private gravity!: Box2D.b2Vec2;
  private world!: Box2D.b2World;

  private marbleMap: { [id: number]: Box2D.b2Body } = {};
  private entities: ({ body: Box2D.b2Body } & MapEntityState)[] = [];

  private deleteCandidates: Box2D.b2Body[] = [];

  async init(): Promise<void> {
    this.Box2D = await Box2DFactory();
    this.gravity = new this.Box2D.b2Vec2(0, 10);
    this.world = new this.Box2D.b2World(this.gravity);
    console.log('box2d ready');
  }

  clear(): void {
    this.clearEntities();
  }

  clearMarbles(): void {
    Object.values(this.marbleMap).forEach((body) => {
      this.world.DestroyBody(body);
    });
    this.marbleMap = {};
  }

  createStage(stage: StageDef): void {
    this.createEntities(stage.entities);
  }

  createEntities(entities?: MapEntity[]) {
    if (!entities) return;

    const bodyTypes = {
      static: this.Box2D.b2_staticBody,
      kinematic: this.Box2D.b2_kinematicBody,
    } as const;

    entities.forEach((entity) => {
      const bodyDef = new this.Box2D.b2BodyDef();
      bodyDef.set_type(bodyTypes[entity.type]);
      const body = this.world.CreateBody(bodyDef);

      const fixtureDef = new this.Box2D.b2FixtureDef();
      fixtureDef.set_density(entity.props.density);
      fixtureDef.set_restitution(entity.props.restitution);

      let shape;
      switch (entity.shape.type) {
        case 'box':
          shape = new this.Box2D.b2PolygonShape();
          shape.SetAsBox(
            entity.shape.width,
            entity.shape.height,
            0,
            entity.shape.rotation,
          );
          fixtureDef.set_shape(shape);
          body.CreateFixture(fixtureDef);
          break;
        case 'polyline':
          shape = new this.Box2D.b2EdgeShape();
          for (let i = 0; i < entity.shape.points.length - 1; i++) {
            const p1 = entity.shape.points[i];
            const p2 = entity.shape.points[i + 1];
            const v1 = new this.Box2D.b2Vec2(p1[0], p1[1]);
            const v2 = new this.Box2D.b2Vec2(p2[0], p2[1]);
            const edge = new this.Box2D.b2EdgeShape();
            edge.SetTwoSided(v1, v2);
            body.CreateFixture(edge, 1);
          }
          break;
        case 'circle':
          shape = new this.Box2D.b2CircleShape();
          shape.set_m_radius(entity.shape.radius);
          fixtureDef.set_shape(shape);
          body.CreateFixture(fixtureDef);
          break;
      }

      body.SetAngularVelocity(entity.props.angularVelocity);
      body.SetTransform(
        new this.Box2D.b2Vec2(entity.position.x, entity.position.y),
        0,
      );
      this.entities.push({
        body,
        x: entity.position.x,
        y: entity.position.y,
        angle: 0,
        shape: entity.shape,
        life: entity.props.life ?? -1,
        effect: entity.props.effect,
      });
    });
  }

  clearEntities() {
    this.entities.forEach((entity) => {
      this.world.DestroyBody(entity.body);
    });
    this.entities = [];
  }

  createMarble(id: number, x: number, y: number): void {
    const circleShape = new this.Box2D.b2CircleShape();
    circleShape.set_m_radius(0.25);

    const bodyDef = new this.Box2D.b2BodyDef();
    bodyDef.set_type(this.Box2D.b2_dynamicBody);
    bodyDef.set_position(new this.Box2D.b2Vec2(x, y));
    // ★ Bullet 모드 활성화 - 빠른 물체의 벽 통과 방지 (CCD)
    bodyDef.set_bullet(true);

    const body = this.world.CreateBody(bodyDef);
    body.CreateFixture(circleShape, 1 + Math.random());
    body.SetAwake(false);
    body.SetEnabled(false);
    this.marbleMap[id] = body;
  }

  shakeMarble(id: number): void {
    const body = this.marbleMap[id];
    if (body) {
      body.ApplyLinearImpulseToCenter(
        new this.Box2D.b2Vec2(Math.random() * 10 - 5, Math.random() * 10 - 5),
        true,
      );
    }
  }

  removeMarble(id: number): void {
    const marble = this.marbleMap[id];
    if (marble) {
      this.world.DestroyBody(marble);
      delete this.marbleMap[id];
    }
  }

  getMarblePosition(id: number): { x: number; y: number; angle: number } {
    const marble = this.marbleMap[id];
    if (marble) {
      const pos = marble.GetPosition();
      return { x: pos.x, y: pos.y, angle: marble.GetAngle() };
    } else {
      return { x: 0, y: 0, angle: 0 };
    }
  }

  getEntities(): MapEntityState[] {
    return this.entities.map((entity) => {
      return {
        ...entity,
        angle: entity.body.GetAngle(),
      };
    });
  }

  impact(id: number): void {
    const src = this.marbleMap[id];
    if (!src) return;

    Object.values(this.marbleMap).forEach((body) => {
      if (body === src) return;

      const distVector = new this.Box2D.b2Vec2(
        body.GetPosition().x,
        body.GetPosition().y,
      );
      distVector.op_sub(src.GetPosition());
      const distSq = distVector.LengthSquared();

      if (distSq < 100) {
        distVector.Normalize();
        const power = 1 - distVector.Length() / 10;
        distVector.op_mul(power * power * 5);
        body.ApplyLinearImpulseToCenter(distVector, true);
      }
    });
  }

  start(): void {
    for (const key in this.marbleMap) {
      const marble = this.marbleMap[key];
      marble.SetAwake(true);
      marble.SetEnabled(true);
    }
  }

  step(deltaSeconds: number): void {
    this.deleteCandidates.forEach((body) => {
      this.world.DestroyBody(body);
    });
    this.deleteCandidates = [];

    // ★ 벽 통과 방지: 마블 속도 제한
    const maxVelocity = 12;
    for (const key in this.marbleMap) {
      const marble = this.marbleMap[key];
      const vel = marble.GetLinearVelocity();
      const speed = Math.sqrt(vel.x * vel.x + vel.y * vel.y);
      if (speed > maxVelocity) {
        const scale = maxVelocity / speed;
        marble.SetLinearVelocity(new this.Box2D.b2Vec2(vel.x * scale, vel.y * scale));
      }
    }

    // ★ 물리 반복 횟수 증가 - 더 정확한 충돌 감지
    this.world.Step(deltaSeconds, 12, 6);

    // ★★★ 벽 경계 강제 적용 - 절대 벽 밖으로 나갈 수 없음! ★★★
    const minX = 6;   // 왼쪽 벽 안쪽
    const maxX = 21;  // 오른쪽 벽 안쪽
    for (const key in this.marbleMap) {
      const marble = this.marbleMap[key];
      const pos = marble.GetPosition();
      let needsCorrection = false;
      let newX = pos.x;
      let newY = pos.y;

      // 벽을 벗어났으면 강제로 안으로 이동
      if (pos.x < minX) {
        newX = minX + 0.5;
        needsCorrection = true;
      } else if (pos.x > maxX) {
        newX = maxX - 0.5;
        needsCorrection = true;
      }

      if (needsCorrection) {
        marble.SetTransform(new this.Box2D.b2Vec2(newX, newY), marble.GetAngle());
        // 벽 방향 속도 제거
        const vel = marble.GetLinearVelocity();
        marble.SetLinearVelocity(new this.Box2D.b2Vec2(0, vel.y * 0.5));
      }
    }

    for (let i = this.entities.length - 1; i >= 0; i--) {
      const entity = this.entities[i];
      if (entity.life > 0) {
        const edge = entity.body.GetContactList();
        if (edge.contact && edge.contact.IsTouching()) {
          this.deleteCandidates.push(entity.body);
          this.entities.splice(i, 1);
        }
      }
    }

    // ★★★ 특수 효과 처리 ★★★
    this.processEffects();
  }

  // 마블과 효과 엔티티 간의 충돌 처리
  private processEffects(): void {
    // 원형 엔티티들 (효과가 없어도 nudge 적용)
    const circleEntities = this.entities.filter(e => e.shape.type === 'circle');
    if (circleEntities.length === 0) return;

    for (const key in this.marbleMap) {
      const marble = this.marbleMap[key];
      const marblePos = marble.GetPosition();

      for (const entity of circleEntities) {
        if (entity.shape.type !== 'circle') continue;

        const entityPos = entity.body.GetPosition();
        const dx = marblePos.x - entityPos.x;
        const dy = marblePos.y - entityPos.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const touchDist = entity.shape.radius + 0.3; // 마블 반지름 + 여유

        if (dist < touchDist) {
          // 특수 효과가 있으면 적용, 없으면 기본 nudge 적용
          const effectToApply = entity.effect || 'nudge';
          this.applyEffect(marble, { ...entity, effect: effectToApply }, dx, dy, dist);
        }
      }
    }
  }

  // 효과 적용
  private applyEffect(
    marble: Box2D.b2Body,
    entity: { body: Box2D.b2Body; effect?: string },
    dx: number,
    dy: number,
    dist: number,
  ): void {
    const vel = marble.GetLinearVelocity();

    switch (entity.effect) {
      case 'explode':
        // 폭발! 주변 마블들을 밀어냄
        this.explodeAt(entity.body.GetPosition());
        break;

      case 'bounce':
        // 강한 바운스 - 반대 방향으로 튕김
        const bounceForce = 8;
        const normX = dx / (dist || 1);
        const normY = dy / (dist || 1);
        marble.SetLinearVelocity(
          new this.Box2D.b2Vec2(normX * bounceForce, normY * bounceForce - 3),
        );
        break;

      case 'speedup':
        // 스피드업 - 아래로 가속
        marble.SetLinearVelocity(
          new this.Box2D.b2Vec2(vel.x * 0.5, vel.y + 8),
        );
        break;

      case 'slow':
        // 슬로우 - 속도 감소
        marble.SetLinearVelocity(
          new this.Box2D.b2Vec2(vel.x * 0.3, vel.y * 0.3),
        );
        break;

      case 'nudge':
        // 넛지 - 공이 걸리지 않게 강하게 밀어줌
        const speed = Math.sqrt(vel.x * vel.x + vel.y * vel.y);
        if (speed < 3) {
          // 속도가 느릴 때 강하게 밀어줌 (걸린 상태)
          const nudgeX = (Math.random() - 0.5) * 8; // 랜덤 좌우 (강화)
          const nudgeY = 5; // 아래로 강하게
          marble.ApplyLinearImpulseToCenter(
            new this.Box2D.b2Vec2(nudgeX, nudgeY),
            true,
          );
        }
        break;
    }
  }

  // 폭발 효과 - 주변 마블들을 밀어냄
  private explodeAt(pos: Box2D.b2Vec2): void {
    const explodeRadius = 5;
    const explodePower = 10;

    for (const key in this.marbleMap) {
      const marble = this.marbleMap[key];
      const marblePos = marble.GetPosition();

      const dx = marblePos.x - pos.x;
      const dy = marblePos.y - pos.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < explodeRadius && dist > 0.1) {
        const power = (1 - dist / explodeRadius) * explodePower;
        const normX = dx / dist;
        const normY = dy / dist;
        marble.ApplyLinearImpulseToCenter(
          new this.Box2D.b2Vec2(normX * power, normY * power - 2),
          true,
        );
      }
    }
  }
}
